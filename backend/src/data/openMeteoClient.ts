import { ForecastInput } from '../services/types/ForecastInput';
import { GeocodingLocation } from '../services/types/GeocodingLocation';
import { GeocodingSearchInput } from '../services/types/GeocodingSearchInput';
import { OpenMeteoClient } from '../services/types/OpenMeteoClient';
import { OpenMeteoForecast } from '../services/types/OpenMeteoForecast';
import { createInfrastructureError } from '../services/weatherError';

const geocodingBaseUrl = 'https://geocoding-api.open-meteo.com/v1/search';
const forecastBaseUrl = 'https://api.open-meteo.com/v1/forecast';
const requestTimeoutMs = 8000;
const geocodingResultCount = 5;
const forecastDays = 7;
const currentVariables = [
  'temperature_2m',
  'apparent_temperature',
  'relative_humidity_2m',
  'precipitation',
  'weather_code',
  'wind_speed_10m',
].join(',');
const dailyVariables = [
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_probability_max',
  'precipitation_sum',
  'weather_code',
].join(',');
const hourlyVariables = ['temperature_2m'].join(',');

interface GeocodingResponse {
  results?: GeocodingLocation[];
}

function createUrl(baseUrl: string, params: Record<string, string | number>) {
  const url = new URL(baseUrl);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });

  return url;
}

async function fetchJson<T>(url: URL): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw createInfrastructureError();

    return (await response.json()) as T;
  } catch {
    throw createInfrastructureError();
  } finally {
    clearTimeout(timeout);
  }
}

export function createOpenMeteoClient(): OpenMeteoClient {
  return {
    async searchLocations(input: GeocodingSearchInput) {
      const url = createUrl(geocodingBaseUrl, {
        name: input.name,
        count: geocodingResultCount,
        language: 'en',
        format: 'json',
      });
      const response = await fetchJson<GeocodingResponse>(url);

      return Array.isArray(response.results) ? response.results : [];
    },

    async getForecast(input: ForecastInput) {
      const url = createUrl(forecastBaseUrl, {
        latitude: input.latitude,
        longitude: input.longitude,
        current: currentVariables,
        daily: dailyVariables,
        hourly: hourlyVariables,
        forecast_days: forecastDays,
        timezone: 'auto',
      });

      return fetchJson<OpenMeteoForecast>(url);
    },
  };
}
