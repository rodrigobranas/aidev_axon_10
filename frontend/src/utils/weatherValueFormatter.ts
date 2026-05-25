import { unavailableWeatherValue, weatherUnitLabels, weatherUnitPrecision } from '@/constants/weatherUnits'
import type { FormatWeatherValueInput, FormattedWeatherValue, MetricWeatherUnit } from '@/types/weather'
import {
  convertCelsiusToFahrenheit,
  convertHectopascalsToInchesMercury,
  convertKilometersPerHourToMilesPerHour,
  convertKilometersToMiles,
  convertMillimetersToInches,
} from './weatherUnitConversion'

const imperialConverters: Partial<Record<MetricWeatherUnit, (value: number) => number>> = {
  celsius: (value) => convertCelsiusToFahrenheit({ celsius: value }),
  kilometersPerHour: (value) => convertKilometersPerHourToMilesPerHour({ kilometersPerHour: value }),
  millimeters: (value) => convertMillimetersToInches({ millimeters: value }),
  kilometers: (value) => convertKilometersToMiles({ kilometers: value }),
  hectopascals: (value) => convertHectopascalsToInchesMercury({ hectopascals: value }),
  percent: (value) => value,
}

function getDisplayValue(input: FormatWeatherValueInput) {
  if (input.unitSystem === 'metric') return input.value ?? 0
  return imperialConverters[input.sourceUnit]?.(input.value ?? 0) ?? input.value ?? 0
}

function formatNumber(input: { value: number; precision: number }) {
  return input.value.toFixed(input.precision).replace(/\.0+$|(\.\d*[1-9])0+$/, '$1')
}

export function formatWeatherValue(input: FormatWeatherValueInput): FormattedWeatherValue {
  const unitLabel = weatherUnitLabels[input.unitSystem][input.sourceUnit]
  const unavailableLabel = input.unavailableLabel ?? unavailableWeatherValue

  if (input.value === undefined) {
    return { valueLabel: unavailableLabel, unitLabel, ariaLabel: unavailableLabel }
  }

  const value = getDisplayValue(input)
  const precision = weatherUnitPrecision[input.unitSystem][input.sourceUnit]
  const valueLabel = formatNumber({ value, precision })

  return {
    valueLabel,
    unitLabel,
    ariaLabel: `${valueLabel} ${unitLabel}`,
  }
}

export function formatWeatherDisplay(input: FormatWeatherValueInput) {
  const formattedValue = formatWeatherValue(input)
  if (input.value === undefined) return formattedValue.valueLabel

  return `${formattedValue.valueLabel} ${formattedValue.unitLabel}`
}
