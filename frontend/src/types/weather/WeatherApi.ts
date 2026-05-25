import type { Coordinates } from './Coordinates'
import type { WeatherReport } from './WeatherReport'

export interface WeatherApi {
  getWeatherByCity(city: string): Promise<WeatherReport>
  getWeatherByCoordinates(coordinates: Coordinates): Promise<WeatherReport>
}
