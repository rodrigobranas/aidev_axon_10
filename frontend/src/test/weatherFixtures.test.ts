import { describe, expect, it } from 'vitest'
import { createWeatherReportFixture, hourlyTemperatureEntryCount } from './weatherFixtures'

describe('weather fixtures', () => {
  it('exposes a complete current-day hourly temperature set', () => {
    // Arrange / Act
    const report = createWeatherReportFixture()

    // Assert
    expect(report.hourlyTemperatures).toHaveLength(hourlyTemperatureEntryCount)
    expect(report.hourlyTemperatures[0]).toEqual({
      time: '2026-05-21T00:00',
      hour: '00:00',
      temperatureCelsius: expect.any(Number),
    })
    expect(report.hourlyTemperatures[hourlyTemperatureEntryCount - 1]).toEqual({
      time: '2026-05-21T23:00',
      hour: '23:00',
      temperatureCelsius: expect.any(Number),
    })
  })
})
