import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app';
import { createForecastFixture, createLocationFixture } from '../test/weatherTestFixtures';
import { WeatherService } from '../services/types/WeatherService';
import { createBusinessError, createInfrastructureError } from '../services/weatherError';

function createWeatherServiceMock(): WeatherService {
  return {
    getWeatherByCity: vi.fn(),
    getWeatherByCoordinates: vi.fn(),
  };
}

describe('weather routes', () => {
  let weatherService: WeatherService;

  beforeEach(() => {
    weatherService = createWeatherServiceMock();
  });

  it('returns city weather reports as JSON', async () => {
    // Arrange
    const report = {
      location: createLocationFixture(),
      current: {
        temperatureCelsius: 19,
        feelsLikeCelsius: 18,
        humidityPercent: 60,
        windSpeedKmh: 10,
        precipitationMm: 0,
        conditionCode: 2,
        conditionLabel: 'Partly cloudy',
        observedAt: '2026-05-21T10:00',
      },
      forecast: [],
      hourlyTemperatures: [{ time: '2026-05-21T10:00', hour: '10:00', temperatureCelsius: 19 }],
      source: { provider: 'open-meteo' as const, retrievedAt: '2026-05-21T12:00:00.000Z' },
    };
    vi.mocked(weatherService.getWeatherByCity).mockResolvedValue(report);

    // Act
    const response = await request(createApp({ weatherService })).get('/city-weather-reports?city=Berlin');

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.location.name).toBe('Berlin');
    expect(response.body.hourlyTemperatures).toEqual([
      { time: '2026-05-21T10:00', hour: '10:00', temperatureCelsius: 19 },
    ]);
    expect(weatherService.getWeatherByCity).toHaveBeenCalledWith({ city: 'Berlin' });
  });

  it('returns coordinate weather reports as JSON', async () => {
    // Arrange
    const forecast = createForecastFixture();
    vi.mocked(weatherService.getWeatherByCoordinates).mockResolvedValue({
      location: { name: 'Current location', latitude: 52.52, longitude: 13.41 },
      current: {
        temperatureCelsius: 19,
        feelsLikeCelsius: 18,
        humidityPercent: 60,
        windSpeedKmh: 10,
        precipitationMm: 0,
        conditionCode: 2,
        conditionLabel: 'Partly cloudy',
        observedAt: '2026-05-21T10:00',
      },
      forecast: [],
      hourlyTemperatures: [{ time: '2026-05-21T10:00', hour: '10:00', temperatureCelsius: 19 }],
      source: { provider: 'open-meteo', retrievedAt: forecast.current?.time ?? '' },
    });

    // Act
    const response = await request(createApp({ weatherService })).get(
      '/coordinate-weather-reports?latitude=52.52&longitude=13.41',
    );

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.location.name).toBe('Current location');
    expect(response.body.hourlyTemperatures).toEqual([
      { time: '2026-05-21T10:00', hour: '10:00', temperatureCelsius: 19 },
    ]);
    expect(weatherService.getWeatherByCoordinates).toHaveBeenCalledWith({ latitude: 52.52, longitude: 13.41 });
  });

  it('returns 422 for business errors', async () => {
    // Arrange
    vi.mocked(weatherService.getWeatherByCity).mockRejectedValue(createBusinessError('CITY_REQUIRED', 'City is required'));

    // Act
    const response = await request(createApp({ weatherService })).get('/city-weather-reports');

    // Assert
    expect(response.status).toBe(422);
    expect(response.body.error).toEqual({ code: 'CITY_REQUIRED', message: 'City is required' });
  });

  it('returns 500 for infrastructure errors', async () => {
    // Arrange
    vi.mocked(weatherService.getWeatherByCoordinates).mockRejectedValue(createInfrastructureError());

    // Act
    const response = await request(createApp({ weatherService })).get(
      '/coordinate-weather-reports?latitude=52.52&longitude=13.41',
    );

    // Assert
    expect(response.status).toBe(500);
    expect(response.body.error.code).toBe('WEATHER_PROVIDER_UNAVAILABLE');
  });

  it('returns 422 when coordinate query parameters are missing', async () => {
    // Arrange
    vi.mocked(weatherService.getWeatherByCoordinates).mockRejectedValue(
      createBusinessError('INVALID_COORDINATES', 'Latitude and longitude must be valid coordinates'),
    );

    // Act
    const response = await request(createApp({ weatherService })).get('/coordinate-weather-reports?latitude=52.52');

    // Assert
    expect(response.status).toBe(422);
    expect(response.body.error).toEqual({
      code: 'INVALID_COORDINATES',
      message: 'Latitude and longitude must be valid coordinates',
    });
    expect(weatherService.getWeatherByCoordinates).toHaveBeenCalledWith({ latitude: 52.52, longitude: Number.NaN });
  });
});
