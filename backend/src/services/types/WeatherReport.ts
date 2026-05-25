import { CurrentWeather } from './CurrentWeather';
import { DailyForecast } from './DailyForecast';
import { HourlyTemperature } from './HourlyTemperature';
import { WeatherLocation } from './WeatherLocation';

export interface WeatherReport {
  location: WeatherLocation;
  current: CurrentWeather;
  forecast: DailyForecast[];
  hourlyTemperatures: HourlyTemperature[];
  source: {
    provider: 'open-meteo';
    retrievedAt: string;
  };
}
