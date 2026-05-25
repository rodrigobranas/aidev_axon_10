import type { Language, TranslationKey, TranslationValues } from '@/types/weather'
import { translateWeather } from '@/utils/weatherTranslation'

function getCopy(input: { language: Language; key: TranslationKey; values?: TranslationValues }) {
  return translateWeather(input)
}

export function buildDashboardCopy(language: Language) {
  const getLocalizedCopy = (key: TranslationKey, values?: TranslationValues) => getCopy({ language, key, values })
  const englishLanguageName = getLocalizedCopy('app.languageName.english')
  const spanishLanguageName = getLocalizedCopy('app.languageName.spanish')
  const activeLanguageName = language === 'en' ? englishLanguageName : spanishLanguageName

  return {
    header: {
      eyebrow: getLocalizedCopy('header.eyebrow'),
      title: getLocalizedCopy('header.title'),
      subtitle: getLocalizedCopy('header.subtitle'),
      languageLabel: getLocalizedCopy('languageToggle.label'),
      languageEnglish: getLocalizedCopy('languageToggle.optionEnglish'),
      languageSpanish: getLocalizedCopy('languageToggle.optionSpanish'),
      currentLanguageText: getLocalizedCopy('languageToggle.current', { language: activeLanguageName }),
    },
    search: {
      label: getLocalizedCopy('search.label'),
      placeholder: getLocalizedCopy('search.placeholder'),
      action: getLocalizedCopy('search.action'),
    },
    geolocation: {
      action: getLocalizedCopy('geolocation.action'),
      locating: getLocalizedCopy('geolocation.locating'),
    },
    unitSystem: {
      label: getLocalizedCopy('unitSystem.label'),
      metric: getLocalizedCopy('unitSystem.metric'),
      imperial: getLocalizedCopy('unitSystem.imperial'),
    },
    state: {
      emptyTitle: getLocalizedCopy('state.emptyTitle'),
      emptyDescription: getLocalizedCopy('state.emptyDescription'),
      loadingTitle: getLocalizedCopy('state.loadingTitle'),
      errorTitle: getLocalizedCopy('error.title'),
    },
    current: {
      getUpdatedLabel: (time: string) => getLocalizedCopy('current.updated', { time }),
      metricLabels: {
        feelsLike: getLocalizedCopy('metric.feelsLike'),
        humidity: getLocalizedCopy('metric.humidity'),
        wind: getLocalizedCopy('metric.wind'),
        precipitation: getLocalizedCopy('metric.precipitation'),
      },
    },
    forecast: {
      heading: getLocalizedCopy('forecast.heading'),
      getRainLabel: (value: string) => getLocalizedCopy('forecast.rain', { value }),
    },
    chart: {
      heading: getLocalizedCopy('chart.heading'),
      summary: getLocalizedCopy('chart.summary'),
      unavailableMessage: getLocalizedCopy('chart.unavailable'),
      getPointLabel: (input: { hour: string; temperature: string }) => getLocalizedCopy('chart.pointLabel', input),
    },
    unavailableLabel: getLocalizedCopy('weatherValue.unavailable'),
  }
}
