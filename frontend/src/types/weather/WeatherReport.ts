import type { CurrentWeather } from './CurrentWeather'
import type { DailyForecast } from './DailyForecast'
import type { WeatherLocation } from './WeatherLocation'

export interface WeatherReport {
  location: WeatherLocation
  current: CurrentWeather
  forecast: DailyForecast[]
  source: {
    provider: 'open-meteo'
    retrievedAt: string
  }
}
