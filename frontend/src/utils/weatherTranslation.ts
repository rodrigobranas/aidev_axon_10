import { weatherTranslations } from '@/constants/weatherTranslations'
import type { Language, TranslationKey, TranslationValues } from '@/types/weather'

interface TranslateWeatherInput {
  language: Language
  key: TranslationKey
  values?: TranslationValues
  translations?: Partial<Record<Language, Partial<Record<TranslationKey, string>>>>
}

const placeholderPattern = /\{([a-zA-Z0-9_]+)\}/g

function interpolateWeatherMessage(template: string, values: TranslationValues = {}) {
  return template.replace(placeholderPattern, (placeholder, key: string) => values[key] ?? placeholder)
}

function getWeatherTranslationTemplate(input: TranslateWeatherInput) {
  const localizedTranslations = input.translations?.[input.language] ?? weatherTranslations[input.language]
  const englishTranslations = input.translations?.en ?? weatherTranslations.en

  return localizedTranslations[input.key] ?? englishTranslations[input.key] ?? input.key
}

export function translateWeather(input: TranslateWeatherInput) {
  const template = getWeatherTranslationTemplate(input)

  return interpolateWeatherMessage(template, input.values)
}
