import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Sun } from 'lucide-react'
import { describe, expect, it } from 'vitest'
import { createWeatherReportFixture } from '@/test/weatherFixtures'
import type { DailyForecast } from '@/types/weather'
import { getForecastConditionIcon, type ForecastConditionTone } from '@/utils/forecastConditionIcon'
import { cityWeatherReportFixture, forecastDayCount } from '../../tests/e2e/weatherReportFixture'

const representativeConditionCodes = [0, 2, 61, 95, 71, 45, 999]

function createForecast(input: Partial<DailyForecast>): DailyForecast {
  return {
    date: '2026-05-21',
    weekday: 'Thu',
    highCelsius: 21,
    lowCelsius: 12,
    conditionLabel: 'Clear sky',
    ...input,
  }
}

describe('getForecastConditionIcon', () => {
  it('uses condition code before label fallback while preserving the provider label', () => {
    // Arrange
    const forecast = createForecast({ conditionCode: 0, conditionLabel: 'Slight rain' })

    // Act
    const metadata = getForecastConditionIcon(forecast)

    // Assert
    expect(metadata).toMatchObject({ Icon: Sun, label: 'Slight rain', tone: 'clear' })
  })

  it('maps cloudy, rainy, stormy, snowy, and foggy codes to distinct non-default tones', () => {
    // Arrange
    const cases: Array<{ code: number, expectedIcon: unknown, expectedTone: ForecastConditionTone }> = [
      { code: 2, expectedIcon: Cloud, expectedTone: 'cloudy' },
      { code: 61, expectedIcon: CloudRain, expectedTone: 'rain' },
      { code: 95, expectedIcon: CloudLightning, expectedTone: 'storm' },
      { code: 71, expectedIcon: CloudSnow, expectedTone: 'snow' },
      { code: 45, expectedIcon: CloudFog, expectedTone: 'fog' },
    ]

    // Act
    const metadata = cases.map(({ code, expectedIcon, expectedTone }) => ({
      ...getForecastConditionIcon(createForecast({ conditionCode: code })),
      expectedIcon,
      expectedTone,
    }))

    // Assert
    expect(metadata).toHaveLength(5)
    expect(new Set(metadata.map(({ tone }) => tone)).size).toBe(5)
    metadata.forEach(({ Icon, tone, expectedIcon, expectedTone }) => {
      expect(Icon).toBe(expectedIcon)
      expect(tone).toBe(expectedTone)
      expect(tone).not.toBe('default')
    })
  })

  it('falls back to the condition label when condition code is missing', () => {
    // Arrange
    const forecast = createForecast({ conditionCode: undefined, conditionLabel: 'Slight rain' })

    // Act
    const metadata = getForecastConditionIcon(forecast)

    // Assert
    expect(metadata).toMatchObject({ Icon: CloudRain, label: 'Slight rain', tone: 'rain' })
  })

  it('returns default metadata without throwing for unknown code and unrecognized label', () => {
    // Arrange
    const forecast = createForecast({ conditionCode: 999, conditionLabel: 'Unmapped condition' })

    // Act
    const metadata = getForecastConditionIcon(forecast)

    // Assert
    expect(metadata.label).toBe('Unmapped condition')
    expect(metadata.tone).toBe('default')
    expect(metadata.Icon).toBe(CloudSun)
  })
})

describe('forecast condition code fixtures', () => {
  it('exposes seven unit test forecast entries with representative condition codes', () => {
    // Arrange
    const report = createWeatherReportFixture()

    // Act
    const conditionCodes = report.forecast.map((day) => day.conditionCode)

    // Assert
    expect(report.forecast).toHaveLength(forecastDayCount)
    expect(conditionCodes).toEqual(representativeConditionCodes)
  })

  it('exposes seven e2e forecast entries with representative condition codes', () => {
    // Act
    const conditionCodes = cityWeatherReportFixture.forecast.map((day) => day.conditionCode)

    // Assert
    expect(cityWeatherReportFixture.forecast).toHaveLength(forecastDayCount)
    expect(conditionCodes).toEqual(representativeConditionCodes)
  })
})
