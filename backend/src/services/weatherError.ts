import { WeatherErrorCode } from './types/WeatherErrorCode';
import { WeatherErrorKind } from './types/WeatherErrorKind';

export class WeatherServiceError extends Error {
  constructor(
    public readonly code: WeatherErrorCode,
    message: string,
    public readonly kind: WeatherErrorKind,
  ) {
    super(message);
    this.name = 'WeatherServiceError';
  }
}

export function createBusinessError(code: WeatherErrorCode, message: string) {
  return new WeatherServiceError(code, message, 'business');
}

export function createInfrastructureError(message = 'Weather service is currently unavailable') {
  return new WeatherServiceError('WEATHER_PROVIDER_UNAVAILABLE', message, 'infrastructure');
}

export function isWeatherServiceError(error: unknown): error is WeatherServiceError {
  return error instanceof WeatherServiceError;
}
