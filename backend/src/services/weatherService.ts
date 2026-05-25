import { CoordinateWeatherInput } from './types/CoordinateWeatherInput';
import { DailyForecast } from './types/DailyForecast';
import { GeocodingLocation } from './types/GeocodingLocation';
import { HourlyTemperature } from './types/HourlyTemperature';
import { OpenMeteoClient } from './types/OpenMeteoClient';
import { OpenMeteoForecast } from './types/OpenMeteoForecast';
import { WeatherLocation } from './types/WeatherLocation';
import { WeatherReport } from './types/WeatherReport';
import { WeatherService } from './types/WeatherService';
import { getWeatherCodeLabel } from './weatherCodeMapper';
import { createBusinessError, createInfrastructureError, isWeatherServiceError } from './weatherError';

const forecastLength = 7;
const minLatitude = -90;
const maxLatitude = 90;
const minLongitude = -180;
const maxLongitude = 180;
const hourlyRecordCount = 24;
const timestampDateLength = 10;
const timestampHourStart = 11;
const timestampHourEnd = 16;
const weekdayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' });

interface CreateWeatherServiceInput {
  openMeteoClient: OpenMeteoClient;
}

function validateCity(city: string) {
  const normalizedCity = city.trim();
  if (!normalizedCity) throw createBusinessError('CITY_REQUIRED', 'City is required');

  return normalizedCity;
}

function validateCoordinates(input: CoordinateWeatherInput) {
  const { latitude, longitude } = input;
  const validLatitude = Number.isFinite(latitude) && latitude >= minLatitude && latitude <= maxLatitude;
  const validLongitude = Number.isFinite(longitude) && longitude >= minLongitude && longitude <= maxLongitude;

  if (!validLatitude || !validLongitude) {
    throw createBusinessError('INVALID_COORDINATES', 'Latitude and longitude must be valid coordinates');
  }
}

function requireNumber(value: unknown) {
  if (typeof value !== 'number' || Number.isNaN(value)) throw createInfrastructureError();

  return value;
}

function requireString(value: unknown) {
  if (typeof value !== 'string' || !value) throw createInfrastructureError();

  return value;
}

function getArrayValue<T>(values: T[] | undefined, index: number) {
  if (!Array.isArray(values) || index >= values.length) throw createInfrastructureError();

  return values[index];
}

function getOptionalArrayValue<T>(values: T[] | undefined, index: number) {
  if (values === undefined) return undefined;

  return getArrayValue(values, index);
}

function getWeekday(date: string) {
  return weekdayFormatter.format(new Date(`${date}T00:00:00.000Z`));
}

function createCityLocation(location: GeocodingLocation): WeatherLocation {
  return {
    name: location.name,
    region: location.admin1,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    timezone: location.timezone,
  };
}

function createCoordinateLocation(input: CoordinateWeatherInput, forecast: OpenMeteoForecast): WeatherLocation {
  return {
    name: 'Current location',
    latitude: input.latitude,
    longitude: input.longitude,
    timezone: forecast.timezone,
  };
}

function createCurrentWeather(forecast: OpenMeteoForecast) {
  const current = forecast.current;
  if (!current) throw createInfrastructureError();

  const conditionCode = current.weather_code;

  return {
    temperatureCelsius: requireNumber(current.temperature_2m),
    feelsLikeCelsius: requireNumber(current.apparent_temperature),
    humidityPercent: requireNumber(current.relative_humidity_2m),
    windSpeedKmh: requireNumber(current.wind_speed_10m),
    precipitationMm: requireNumber(current.precipitation),
    conditionCode,
    conditionLabel: getWeatherCodeLabel(conditionCode),
    observedAt: requireString(current.time),
  };
}

function createDailyForecast(forecast: OpenMeteoForecast, index: number): DailyForecast {
  const daily = forecast.daily;
  if (!daily) throw createInfrastructureError();

  const date = requireString(getArrayValue(daily.time, index));
  const conditionCode = getArrayValue(daily.weather_code, index);

  return {
    date,
    weekday: getWeekday(date),
    highCelsius: requireNumber(getArrayValue(daily.temperature_2m_max, index)),
    lowCelsius: requireNumber(getArrayValue(daily.temperature_2m_min, index)),
    precipitationProbabilityPercent: getOptionalArrayValue(daily.precipitation_probability_max, index) ?? undefined,
    precipitationMm: getArrayValue(daily.precipitation_sum, index),
    conditionCode,
    conditionLabel: getWeatherCodeLabel(conditionCode),
  };
}

function createForecastDays(forecast: OpenMeteoForecast) {
  const dates = forecast.daily?.time;
  if (!Array.isArray(dates) || dates.length < forecastLength) throw createInfrastructureError();

  return Array.from({ length: forecastLength }, (_, index) => createDailyForecast(forecast, index));
}

function getTimestampDate(timestamp: string) {
  return timestamp.slice(0, timestampDateLength);
}

function getTimestampHour(timestamp: string) {
  return timestamp.slice(timestampHourStart, timestampHourEnd);
}

function isExpectedHourlyTimestamp(timestamp: string, date: string, hour: number) {
  return timestamp === `${date}T${String(hour).padStart(2, '0')}:00`;
}

function createHourlyTemperature(time: string, temperature: unknown): HourlyTemperature | undefined {
  if (typeof temperature !== 'number' || Number.isNaN(temperature)) return undefined;

  return {
    time,
    hour: getTimestampHour(time),
    temperatureCelsius: temperature,
  };
}

function isHourlyTemperature(value: HourlyTemperature | undefined): value is HourlyTemperature {
  return value !== undefined;
}

function createHourlyTemperatures(forecast: OpenMeteoForecast, currentObservedAt: string): HourlyTemperature[] {
  const hourly = forecast.hourly;
  const targetDate = getTimestampDate(currentObservedAt);
  const times = hourly?.time;
  const temperatures = hourly?.temperature_2m;
  if (!Array.isArray(times) || !Array.isArray(temperatures)) return [];
  if (times.length !== temperatures.length) return [];

  const currentDayRecords = times
    .map((time, index) => ({ time, temperature: temperatures[index] }))
    .filter((record) => getTimestampDate(record.time) === targetDate);
  if (currentDayRecords.length !== hourlyRecordCount) return [];
  if (!currentDayRecords.every((record, hour) => isExpectedHourlyTimestamp(record.time, targetDate, hour))) return [];

  const hourlyTemperatures = currentDayRecords.map((record) => createHourlyTemperature(record.time, record.temperature));

  if (!hourlyTemperatures.every(isHourlyTemperature)) return [];

  return hourlyTemperatures;
}

function createWeatherReport(location: WeatherLocation, forecast: OpenMeteoForecast): WeatherReport {
  const current = createCurrentWeather(forecast);

  return {
    location: { ...location, timezone: location.timezone ?? forecast.timezone },
    current,
    forecast: createForecastDays(forecast),
    hourlyTemperatures: createHourlyTemperatures(forecast, current.observedAt),
    source: {
      provider: 'open-meteo',
      retrievedAt: new Date().toISOString(),
    },
  };
}

function handleServiceError(error: unknown): never {
  if (isWeatherServiceError(error)) throw error;

  throw createInfrastructureError();
}

export function createWeatherService(input: CreateWeatherServiceInput): WeatherService {
  const { openMeteoClient } = input;

  return {
    async getWeatherByCity({ city }) {
      try {
        const normalizedCity = validateCity(city);
        const locations = await openMeteoClient.searchLocations({ name: normalizedCity });
        if (!locations[0]) throw createBusinessError('CITY_NOT_FOUND', 'City could not be found');

        const forecast = await openMeteoClient.getForecast(locations[0]);
        return createWeatherReport(createCityLocation(locations[0]), forecast);
      } catch (error) {
        handleServiceError(error);
      }
    },

    async getWeatherByCoordinates(coordinates) {
      try {
        validateCoordinates(coordinates);
        const forecast = await openMeteoClient.getForecast(coordinates);

        return createWeatherReport(createCoordinateLocation(coordinates, forecast), forecast);
      } catch (error) {
        handleServiceError(error);
      }
    },
  };
}
