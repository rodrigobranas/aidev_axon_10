import { CurrentWeather } from './CurrentWeather';
import { DailyForecast } from './DailyForecast';
import { WeatherLocation } from './WeatherLocation';

export interface WeatherReport {
  location: WeatherLocation;
  current: CurrentWeather;
  forecast: DailyForecast[];
  source: {
    provider: 'open-meteo';
    retrievedAt: string;
  };
}
