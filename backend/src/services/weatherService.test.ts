import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createForecastFixture,
  createHourlyTemperaturesFixture,
  createHourlyTimesFixture,
  createLocationFixture,
} from '../test/weatherTestFixtures';
import { OpenMeteoClient } from './types/OpenMeteoClient';
import { createWeatherService } from './weatherService';

describe('createWeatherService', () => {
  let openMeteoClient: OpenMeteoClient;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-05-21T12:00:00.000Z'));
    openMeteoClient = {
      searchLocations: vi.fn(),
      getForecast: vi.fn(),
    };
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('normalizes city weather with current conditions and seven forecast entries', async () => {
    // Arrange
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(createForecastFixture());
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: ' Berlin ' });

    // Assert
    expect(openMeteoClient.searchLocations).toHaveBeenCalledWith({ name: 'Berlin' });
    expect(report.location).toMatchObject({ name: 'Berlin', country: 'Germany' });
    expect(report.current.conditionLabel).toBe('Partly cloudy');
    expect(report.forecast).toHaveLength(7);
    expect(report.forecast[0]).toMatchObject({ weekday: 'Thu', highCelsius: 21 });
    expect(report.hourlyTemperatures).toHaveLength(24);
    expect(report.hourlyTemperatures[0]).toEqual({
      time: '2026-05-21T00:00',
      hour: '00:00',
      temperatureCelsius: 12,
    });
    expect(report.hourlyTemperatures[23]).toEqual({
      time: '2026-05-21T23:00',
      hour: '23:00',
      temperatureCelsius: 23.5,
    });
    expect(report.source.retrievedAt).toBe('2026-05-21T12:00:00.000Z');
  });

  it('normalizes only provider-local current-day hourly temperatures', async () => {
    // Arrange
    const forecast = createForecastFixture();
    forecast.hourly = {
      time: [
        ...createHourlyTimesFixture('2026-05-20'),
        ...createHourlyTimesFixture('2026-05-21'),
        ...createHourlyTimesFixture('2026-05-22'),
      ],
      temperature_2m: [
        ...createHourlyTemperaturesFixture().map((temperature) => temperature - 5),
        ...createHourlyTemperaturesFixture(),
        ...createHourlyTemperaturesFixture().map((temperature) => temperature + 5),
      ],
    };
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(forecast);
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: 'Berlin' });

    // Assert
    expect(report.hourlyTemperatures).toHaveLength(24);
    expect(report.hourlyTemperatures.map((temperature) => temperature.time)).toEqual(createHourlyTimesFixture());
    expect(report.hourlyTemperatures[0].temperatureCelsius).toBe(12);
    expect(report.hourlyTemperatures[23].temperatureCelsius).toBe(23.5);
  });

  it('keeps weather data valid when hourly provider data is missing', async () => {
    // Arrange
    const forecast = createForecastFixture();
    delete forecast.hourly;
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(forecast);
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: 'Berlin' });

    // Assert
    expect(report.current.conditionLabel).toBe('Partly cloudy');
    expect(report.forecast).toHaveLength(7);
    expect(report.hourlyTemperatures).toEqual([]);
  });

  it('keeps weather data valid when hourly arrays are mismatched', async () => {
    // Arrange
    const forecast = createForecastFixture();
    forecast.hourly?.temperature_2m?.pop();
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(forecast);
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: 'Berlin' });

    // Assert
    expect(report.current.conditionLabel).toBe('Partly cloudy');
    expect(report.forecast).toHaveLength(7);
    expect(report.hourlyTemperatures).toEqual([]);
  });

  it('keeps weather data valid when current-day hourly arrays are short', async () => {
    // Arrange
    const forecast = createForecastFixture();
    forecast.hourly = {
      time: createHourlyTimesFixture().slice(0, 23),
      temperature_2m: createHourlyTemperaturesFixture().slice(0, 23),
    };
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(forecast);
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: 'Berlin' });

    // Assert
    expect(report.current.conditionLabel).toBe('Partly cloudy');
    expect(report.forecast).toHaveLength(7);
    expect(report.hourlyTemperatures).toEqual([]);
  });

  it('keeps weather data valid when current-day hourly timestamps are malformed', async () => {
    // Arrange
    const forecast = createForecastFixture();
    const times = createHourlyTimesFixture();
    times[12] = '2026-05-21 12:00';
    forecast.hourly = {
      time: times,
      temperature_2m: createHourlyTemperaturesFixture(),
    };
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(forecast);
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: 'Berlin' });

    // Assert
    expect(report.current.conditionLabel).toBe('Partly cloudy');
    expect(report.forecast).toHaveLength(7);
    expect(report.hourlyTemperatures).toEqual([]);
  });

  it('keeps weather data valid when hourly temperatures are non-numeric', async () => {
    // Arrange
    const forecast = createForecastFixture();
    const temperatures: unknown[] = createHourlyTemperaturesFixture();
    temperatures[12] = 'warm';
    forecast.hourly = {
      time: createHourlyTimesFixture(),
      temperature_2m: temperatures,
    };
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(forecast);
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: 'Berlin' });

    // Assert
    expect(report.current.conditionLabel).toBe('Partly cloudy');
    expect(report.forecast).toHaveLength(7);
    expect(report.hourlyTemperatures).toEqual([]);
  });

  it('rejects an empty city as a business error', async () => {
    // Arrange
    const service = createWeatherService({ openMeteoClient });

    // Act & Assert
    await expect(service.getWeatherByCity({ city: '   ' })).rejects.toMatchObject({
      code: 'CITY_REQUIRED',
      kind: 'business',
    });
  });

  it('rejects unmatched cities as a business error', async () => {
    // Arrange
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([]);
    const service = createWeatherService({ openMeteoClient });

    // Act & Assert
    await expect(service.getWeatherByCity({ city: 'Atlantis' })).rejects.toMatchObject({
      code: 'CITY_NOT_FOUND',
      kind: 'business',
    });
  });

  it('rejects invalid coordinates as a business error', async () => {
    // Arrange
    const service = createWeatherService({ openMeteoClient });

    // Act & Assert
    await expect(service.getWeatherByCoordinates({ latitude: 100, longitude: 13 })).rejects.toMatchObject({
      code: 'INVALID_COORDINATES',
      kind: 'business',
    });
  });

  it('classifies malformed provider forecasts as infrastructure errors', async () => {
    // Arrange
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue({ latitude: 52.52, longitude: 13.41 });
    const service = createWeatherService({ openMeteoClient });

    // Act & Assert
    await expect(service.getWeatherByCity({ city: 'Berlin' })).rejects.toMatchObject({
      code: 'WEATHER_PROVIDER_UNAVAILABLE',
      kind: 'infrastructure',
    });
  });

  it('keeps forecasts valid when precipitation probability is not reported', async () => {
    // Arrange
    const forecast = createForecastFixture();
    delete forecast.daily?.precipitation_probability_max;
    vi.mocked(openMeteoClient.searchLocations).mockResolvedValue([createLocationFixture()]);
    vi.mocked(openMeteoClient.getForecast).mockResolvedValue(forecast);
    const service = createWeatherService({ openMeteoClient });

    // Act
    const report = await service.getWeatherByCity({ city: 'Berlin' });

    // Assert
    expect(report.forecast).toHaveLength(7);
    expect(report.forecast[0].precipitationProbabilityPercent).toBeUndefined();
  });
});
