import type { WeatherErrorCode } from './WeatherErrorCode'
import type { TranslationKey } from './TranslationKey'
import type { TranslationValues } from './TranslationValues'

export interface DashboardError {
  code: WeatherErrorCode | 'EMPTY_CITY' | 'GEOLOCATION_UNAVAILABLE' | 'GEOLOCATION_DENIED'
  messageKey: TranslationKey
  messageValues?: TranslationValues
  message: string
}
