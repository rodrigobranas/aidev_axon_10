import { apiBaseUrl, weatherMessages, weatherRequestTimeoutMs } from '@/constants/weather'
import type { Coordinates, WeatherApi, WeatherErrorResponse, WeatherReport } from '@/types/weather'

export class WeatherApiError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'WeatherApiError'
  }
}

async function parseWeatherResponse(response: Response) {
  const payload: unknown = await response.json().catch(() => null)

  if (response.ok) {
    return payload as WeatherReport
  }

  const errorResponse = payload as Partial<WeatherErrorResponse> | null
  const code = errorResponse?.error?.code ?? 'WEATHER_PROVIDER_UNAVAILABLE'
  const message = errorResponse?.error?.message ?? weatherMessages.providerFailed
  throw new WeatherApiError(code, message)
}

async function requestWeather(path: string) {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), weatherRequestTimeoutMs)

  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    return await parseWeatherResponse(response)
  } catch (error) {
    if (error instanceof WeatherApiError) throw error
    throw new WeatherApiError('WEATHER_PROVIDER_UNAVAILABLE', weatherMessages.providerFailed)
  } finally {
    window.clearTimeout(timeoutId)
  }
}

export const weatherApi: WeatherApi = {
  getWeatherByCity(city: string) {
    const cityQuery = encodeURIComponent(city)
    return requestWeather(`/city-weather-reports?city=${cityQuery}`)
  },
  getWeatherByCoordinates(coordinates: Coordinates) {
    const params = new URLSearchParams({
      latitude: String(coordinates.latitude),
      longitude: String(coordinates.longitude),
    })
    return requestWeather(`/coordinate-weather-reports?${params.toString()}`)
  },
}
