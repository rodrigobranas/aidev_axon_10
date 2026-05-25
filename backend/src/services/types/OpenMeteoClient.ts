import { ForecastInput } from './ForecastInput';
import { GeocodingLocation } from './GeocodingLocation';
import { GeocodingSearchInput } from './GeocodingSearchInput';
import { OpenMeteoForecast } from './OpenMeteoForecast';

export interface OpenMeteoClient {
  searchLocations(input: GeocodingSearchInput): Promise<GeocodingLocation[]>;
  getForecast(input: ForecastInput): Promise<OpenMeteoForecast>;
}
