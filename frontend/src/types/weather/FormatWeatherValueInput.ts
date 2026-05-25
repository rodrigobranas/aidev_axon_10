import type { UnitSystem } from '@/types/UnitSystem'
import type { MetricWeatherUnit } from './MetricWeatherUnit'

export interface FormatWeatherValueInput {
  value: number | undefined
  sourceUnit: MetricWeatherUnit
  unitSystem: UnitSystem
  unavailableLabel?: string
}
