import { CityWeatherInput } from './CityWeatherInput';
import { CoordinateWeatherInput } from './CoordinateWeatherInput';
import { WeatherReport } from './WeatherReport';

export interface WeatherService {
  getWeatherByCity(input: CityWeatherInput): Promise<WeatherReport>;
  getWeatherByCoordinates(input: CoordinateWeatherInput): Promise<WeatherReport>;
}
