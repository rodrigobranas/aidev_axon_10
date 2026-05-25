import { WeatherErrorCode } from './WeatherErrorCode';

export interface WeatherErrorResponse {
  error: {
    code: WeatherErrorCode;
    message: string;
  };
}
