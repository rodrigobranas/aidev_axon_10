import type { UnitSystem } from '@/types/UnitSystem'
import type { MetricWeatherUnit } from '@/types/weather'

export const unavailableWeatherValue = 'Not reported'

export const unitSystemLabels: Record<UnitSystem, string> = {
  metric: 'Metric',
  imperial: 'Imperial',
}

export const weatherUnitLabels: Record<UnitSystem, Record<MetricWeatherUnit, string>> = {
  metric: {
    celsius: '°C',
    kilometersPerHour: 'km/h',
    millimeters: 'mm',
    kilometers: 'km',
    hectopascals: 'hPa',
    percent: '%',
  },
  imperial: {
    celsius: '°F',
    kilometersPerHour: 'mph',
    millimeters: 'in',
    kilometers: 'mi',
    hectopascals: 'inHg',
    percent: '%',
  },
}

export const weatherConversionFactors = {
  kilometersToMiles: 0.621371,
  millimetersPerInch: 25.4,
  hectopascalsToInchesMercury: 0.02953,
  fahrenheitMultiplier: 9 / 5,
  fahrenheitOffset: 32,
} as const

export const weatherUnitPrecision: Record<UnitSystem, Record<MetricWeatherUnit, number>> = {
  metric: {
    celsius: 0,
    kilometersPerHour: 0,
    millimeters: 1,
    kilometers: 1,
    hectopascals: 0,
    percent: 0,
  },
  imperial: {
    celsius: 0,
    kilometersPerHour: 0,
    millimeters: 2,
    kilometers: 1,
    hectopascals: 2,
    percent: 0,
  },
}
