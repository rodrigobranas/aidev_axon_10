import { afterEach, describe, expect, it, vi } from 'vitest'
import { createWeatherReportFixture } from '@/test/weatherFixtures'
import { weatherApi, WeatherApiError } from './weatherApi'

describe('weatherApi', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('requests city weather from the backend endpoint', async () => {
    // Arrange
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ location: { name: 'Berlin' }, current: {}, forecast: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    // Act
    await weatherApi.getWeatherByCity('Berlin')

    // Assert
    expect(fetchMock).toHaveBeenCalledWith('http://localhost:3000/city-weather-reports?city=Berlin', expect.objectContaining({ headers: { Accept: 'application/json' } }))
  })

  it('preserves hourly temperatures from a city weather response', async () => {
    // Arrange
    const report = createWeatherReportFixture()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(report), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    // Act
    const response = await weatherApi.getWeatherByCity('Berlin')

    // Assert
    expect(response.hourlyTemperatures).toEqual(report.hourlyTemperatures)
  })

  it('preserves hourly temperatures from a coordinate weather response', async () => {
    // Arrange
    const report = createWeatherReportFixture()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(report), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    // Act
    const response = await weatherApi.getWeatherByCoordinates({ latitude: 52.52, longitude: 13.41 })

    // Assert
    expect(response.hourlyTemperatures).toEqual(report.hourlyTemperatures)
  })

  it('maps backend business errors to WeatherApiError', async () => {
    // Arrange
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ error: { code: 'CITY_NOT_FOUND', message: 'City was not found.' } }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    // Act
    const request = weatherApi.getWeatherByCity('Missing')

    // Assert
    await expect(request).rejects.toMatchObject(new WeatherApiError('CITY_NOT_FOUND', 'City was not found.'))
  })

  it('maps failed network requests to provider errors', async () => {
    // Arrange
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network failed'))

    // Act
    const request = weatherApi.getWeatherByCoordinates({ latitude: 52.52, longitude: 13.41 })

    // Assert
    await expect(request).rejects.toMatchObject({ code: 'WEATHER_PROVIDER_UNAVAILABLE' })
  })
})
