import type { CurrentWeather } from './CurrentWeather'
import type { DailyForecast } from './DailyForecast'
import type { HourlyTemperature } from './HourlyTemperature'
import type { WeatherLocation } from './WeatherLocation'

export interface WeatherReport {
  location: WeatherLocation
  current: CurrentWeather
  forecast: DailyForecast[]
  hourlyTemperatures: HourlyTemperature[]
  source: {
    provider: 'open-meteo'
    retrievedAt: string
  }
}
