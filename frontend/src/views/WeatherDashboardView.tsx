import { CitySearchForm } from '@/components/weather/CitySearchForm'
import { CurrentWeatherSummary } from '@/components/weather/CurrentWeatherSummary'
import { DashboardShell } from '@/components/weather/DashboardShell'
import { EmptyWeatherState } from '@/components/weather/EmptyWeatherState'
import { ErrorWeatherState } from '@/components/weather/ErrorWeatherState'
import { ForecastList } from '@/components/weather/ForecastList'
import { GeolocationButton } from '@/components/weather/GeolocationButton'
import { WeatherHeader } from '@/components/weather/WeatherHeader'
import { LoadingWeatherState } from '@/components/weather/LoadingWeatherState'
import { UnitSystemToggle } from '@/components/weather/UnitSystemToggle'
import { useDocumentLanguage } from '@/hooks/useDocumentLanguage'
import { useWeatherDashboard } from '@/hooks/useWeatherDashboard'
import type { Language, TranslationKey, TranslationValues, WeatherApi } from '@/types/weather'
import { translateWeather } from '@/utils/weatherTranslation'

interface WeatherDashboardViewProps {
  weatherApi?: WeatherApi
}

type WeatherDashboardController = ReturnType<typeof useWeatherDashboard>
type WeatherDashboardCopy = ReturnType<typeof buildDashboardCopy>

function getCopy(input: { language: Language; key: TranslationKey; values?: TranslationValues }) {
  return translateWeather(input)
}

function buildDashboardCopy(language: Language) {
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
    unavailableLabel: getLocalizedCopy('weatherValue.unavailable'),
  }
}

function WeatherDashboardControls({ dashboard, copy, cityError }: { dashboard: WeatherDashboardController; copy: WeatherDashboardCopy; cityError?: string }) {
  return (
    <section className="flex flex-col gap-3 lg:flex-row lg:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-3 md:flex-row">
        <CitySearchForm
          city={dashboard.city}
          label={copy.search.label}
          placeholder={copy.search.placeholder}
          actionLabel={copy.search.action}
          errorMessage={cityError}
          isLoading={dashboard.isLoading}
          onCityChange={dashboard.setCity}
          onSubmit={dashboard.searchCity}
        />
        <GeolocationButton
          status={dashboard.geolocationStatus}
          disabled={dashboard.isLoading}
          actionLabel={copy.geolocation.action}
          locatingLabel={copy.geolocation.locating}
          onRequest={dashboard.requestGeolocation}
        />
      </div>
      <UnitSystemToggle
        value={dashboard.unitSystem}
        label={copy.unitSystem.label}
        metricLabel={copy.unitSystem.metric}
        imperialLabel={copy.unitSystem.imperial}
        onChange={dashboard.setUnitSystem}
      />
    </section>
  )
}

function WeatherDashboardResults({ dashboard, copy }: { dashboard: WeatherDashboardController; copy: WeatherDashboardCopy }) {
  if (!dashboard.report || dashboard.isLoading) return null

  return (
    <div className="grid gap-4">
      <CurrentWeatherSummary
        report={dashboard.report}
        unitSystem={dashboard.unitSystem}
        getUpdatedLabel={copy.current.getUpdatedLabel}
        metricLabels={copy.current.metricLabels}
        unavailableLabel={copy.unavailableLabel}
      />
      <ForecastList
        forecast={dashboard.report.forecast}
        unitSystem={dashboard.unitSystem}
        heading={copy.forecast.heading}
        getRainLabel={copy.forecast.getRainLabel}
        unavailableLabel={copy.unavailableLabel}
      />
    </div>
  )
}

function WeatherDashboardStates({ dashboard, copy, cityError }: { dashboard: WeatherDashboardController; copy: WeatherDashboardCopy; cityError?: string }) {
  return (
    <>
      {dashboard.error && !cityError ? <ErrorWeatherState error={dashboard.error} title={copy.state.errorTitle} /> : null}
      {dashboard.isLoading ? <LoadingWeatherState title={copy.state.loadingTitle} statusText={dashboard.statusText} /> : null}
      {!dashboard.isLoading && !dashboard.report ? <EmptyWeatherState title={copy.state.emptyTitle} description={copy.state.emptyDescription} /> : null}
      <WeatherDashboardResults dashboard={dashboard} copy={copy} />
    </>
  )
}

export function WeatherDashboardView({ weatherApi }: WeatherDashboardViewProps) {
  const dashboard = useWeatherDashboard(weatherApi)
  const copy = buildDashboardCopy(dashboard.language)
  const cityError = dashboard.error?.code === 'EMPTY_CITY' ? dashboard.error.message : undefined
  useDocumentLanguage(dashboard.language)

  return (
    <DashboardShell statusText={dashboard.statusText}>
      <div className="flex flex-col gap-5">
        <WeatherHeader language={dashboard.language} onLanguageChange={dashboard.setLanguage} copy={copy.header} />
        <WeatherDashboardControls dashboard={dashboard} copy={copy} cityError={cityError} />
        <WeatherDashboardStates dashboard={dashboard} copy={copy} cityError={cityError} />
      </div>
    </DashboardShell>
  )
}
