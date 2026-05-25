import { weatherConversionFactors } from '@/constants/weatherUnits'

export function convertCelsiusToFahrenheit(input: { celsius: number }) {
  return (input.celsius * weatherConversionFactors.fahrenheitMultiplier) + weatherConversionFactors.fahrenheitOffset
}

export function convertKilometersPerHourToMilesPerHour(input: { kilometersPerHour: number }) {
  return input.kilometersPerHour * weatherConversionFactors.kilometersToMiles
}

export function convertMillimetersToInches(input: { millimeters: number }) {
  return input.millimeters / weatherConversionFactors.millimetersPerInch
}

export function convertKilometersToMiles(input: { kilometers: number }) {
  return input.kilometers * weatherConversionFactors.kilometersToMiles
}

export function convertHectopascalsToInchesMercury(input: { hectopascals: number }) {
  return input.hectopascals * weatherConversionFactors.hectopascalsToInchesMercury
}
