import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createForecastFixture, createLocationFixture } from '../test/weatherTestFixtures';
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
    expect(report.source.retrievedAt).toBe('2026-05-21T12:00:00.000Z');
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
