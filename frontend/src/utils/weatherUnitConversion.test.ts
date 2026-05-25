import { describe, expect, it } from 'vitest'
import {
  convertCelsiusToFahrenheit,
  convertHectopascalsToInchesMercury,
  convertKilometersPerHourToMilesPerHour,
  convertKilometersToMiles,
  convertMillimetersToInches,
} from './weatherUnitConversion'

describe('weatherUnitConversion', () => {
  it('converts celsius to fahrenheit', () => {
    // Arrange
    const celsius = 20

    // Act
    const fahrenheit = convertCelsiusToFahrenheit({ celsius })

    // Assert
    expect(fahrenheit).toBe(68)
  })

  it('converts kilometers per hour to miles per hour', () => {
    // Arrange
    const kilometersPerHour = 16.09344

    // Act
    const milesPerHour = convertKilometersPerHourToMilesPerHour({ kilometersPerHour })

    // Assert
    expect(milesPerHour).toBeCloseTo(10)
  })

  it('converts millimeters to inches', () => {
    // Arrange
    const millimeters = 25.4

    // Act
    const inches = convertMillimetersToInches({ millimeters })

    // Assert
    expect(inches).toBe(1)
  })

  it('converts kilometers to miles', () => {
    // Arrange
    const kilometers = 10

    // Act
    const miles = convertKilometersToMiles({ kilometers })

    // Assert
    expect(miles).toBeCloseTo(6.21371)
  })

  it('converts hectopascals to inches of mercury for future pressure display', () => {
    // Arrange
    const hectopascals = 1013.25

    // Act
    const inchesMercury = convertHectopascalsToInchesMercury({ hectopascals })

    // Assert
    expect(inchesMercury).toBeCloseTo(29.92, 2)
  })
})
