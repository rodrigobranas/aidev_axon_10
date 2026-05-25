import type { DashboardError } from './DashboardError'
import type { GeolocationStatus } from './GeolocationStatus'
import type { Language } from './Language'
import type { TranslationKey } from './TranslationKey'
import type { TranslationValues } from './TranslationValues'
import type { WeatherReport } from './WeatherReport'
import type { UnitSystem } from '../UnitSystem'

export interface WeatherDashboardState {
  language: Language
  city: string
  report: WeatherReport | null
  error: DashboardError | null
  isLoading: boolean
  geolocationStatus: GeolocationStatus
  unitSystem: UnitSystem
  statusKey: TranslationKey
  statusValues?: TranslationValues
  statusText: string
  lastSubmittedCity: string
}
