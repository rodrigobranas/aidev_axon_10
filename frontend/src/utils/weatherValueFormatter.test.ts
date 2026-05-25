import { describe, expect, it } from 'vitest'
import { unavailableWeatherValue } from '@/constants/weatherUnits'
import { formatWeatherDisplay, formatWeatherValue } from './weatherValueFormatter'

describe('weatherValueFormatter', () => {
  it('formats metric unit labels and rounding', () => {
    // Arrange
    const input = { value: 19.6, sourceUnit: 'celsius' as const, unitSystem: 'metric' as const }

    // Act
    const result = formatWeatherValue(input)

    // Assert
    expect(result).toEqual({ valueLabel: '20', unitLabel: '°C', ariaLabel: '20 °C' })
  })

  it('formats imperial temperature labels and rounding', () => {
    // Arrange
    const input = { value: 20, sourceUnit: 'celsius' as const, unitSystem: 'imperial' as const }

    // Act
    const result = formatWeatherDisplay(input)

    // Assert
    expect(result).toBe('68 °F')
  })

  it('formats wind speed in miles per hour for imperial display', () => {
    // Arrange
    const input = { value: 16.09344, sourceUnit: 'kilometersPerHour' as const, unitSystem: 'imperial' as const }

    // Act
    const result = formatWeatherDisplay(input)

    // Assert
    expect(result).toBe('10 mph')
  })

  it('formats precipitation in metric and imperial precision', () => {
    // Arrange
    const metricInput = { value: 1.24, sourceUnit: 'millimeters' as const, unitSystem: 'metric' as const }
    const imperialInput = { value: 25.4, sourceUnit: 'millimeters' as const, unitSystem: 'imperial' as const }

    // Act
    const metricResult = formatWeatherDisplay(metricInput)
    const imperialResult = formatWeatherDisplay(imperialInput)

    // Assert
    expect(metricResult).toBe('1.2 mm')
    expect(imperialResult).toBe('1 in')
  })

  it('keeps percentages unchanged across unit systems', () => {
    // Arrange
    const input = { value: 61, sourceUnit: 'percent' as const, unitSystem: 'imperial' as const }

    // Act
    const result = formatWeatherDisplay(input)

    // Assert
    expect(result).toBe('61 %')
  })

  it('preserves unavailable values instead of converting placeholders', () => {
    // Arrange
    const input = { value: undefined, sourceUnit: 'millimeters' as const, unitSystem: 'imperial' as const }

    // Act
    const result = formatWeatherValue(input)

    // Assert
    expect(result.valueLabel).toBe(unavailableWeatherValue)
    expect(result.unitLabel).toBe('in')
    expect(result.ariaLabel).toBe(unavailableWeatherValue)
  })
})
