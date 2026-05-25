import { describe, expect, it } from 'vitest'
import { weatherTranslations } from '@/constants/weatherTranslations'
import { translateWeather } from './weatherTranslation'

describe('translateWeather', () => {
  it('returns English copy by default language key', () => {
    // Arrange / Act
    const copy = translateWeather({ language: 'en', key: 'status.initial' })

    // Assert
    expect(copy).toBe('Search for a city to see current weather and the seven-day forecast.')
  })

  it('keeps Spanish translation coverage aligned with English keys', () => {
    // Arrange
    const englishKeys = Object.keys(weatherTranslations.en).sort()
    const spanishKeys = Object.keys(weatherTranslations.es).sort()

    // Act / Assert
    expect(spanishKeys).toEqual(englishKeys)
  })

  it('falls back to English when non-English copy is missing', () => {
    // Arrange / Act
    const copy = translateWeather({
      language: 'es',
      key: 'search.action',
      translations: { es: {} },
    })

    // Assert
    expect(copy).toBe('Search')
  })

  it('interpolates named values in dynamic messages', () => {
    // Arrange / Act
    const copy = translateWeather({
      language: 'es',
      key: 'status.loadingCity',
      values: { city: 'Berlin' },
    })

    // Assert
    expect(copy).toBe('Cargando clima para Berlin.')
  })
})
