import { useRef, useState } from 'react'
import { geolocationTimeoutMs } from '@/constants/weather'
import { defaultLanguage } from '@/constants/weatherTranslations'
import { weatherApi as defaultWeatherApi, WeatherApiError } from '@/services/weatherApi'
import type { UnitSystem } from '@/types/UnitSystem'
import type { Coordinates, DashboardError, Language, TranslationKey, TranslationValues, WeatherApi, WeatherDashboardState, WeatherReport } from '@/types/weather'
import { formatLocation } from '@/utils/weatherFormatting'
import { translateWeather } from '@/utils/weatherTranslation'

interface WeatherDashboardActions {
  setCity(city: string): void
  setUnitSystem(input: { unitSystem: UnitSystem }): void
  setLanguage(language: Language): void
  searchCity(): Promise<void>
  requestGeolocation(): void
}

interface DashboardErrorInput {
  code: DashboardError['code']
  messageValues?: TranslationValues
}

const dashboardErrorCodes = ['CITY_REQUIRED', 'CITY_NOT_FOUND', 'INVALID_COORDINATES', 'WEATHER_PROVIDER_UNAVAILABLE', 'EMPTY_CITY', 'GEOLOCATION_UNAVAILABLE', 'GEOLOCATION_DENIED'] as const

const dashboardErrorMessageKeys: Record<DashboardError['code'], TranslationKey> = {
  CITY_REQUIRED: 'error.emptyCity',
  CITY_NOT_FOUND: 'error.cityNotFound',
  INVALID_COORDINATES: 'error.invalidCoordinates',
  WEATHER_PROVIDER_UNAVAILABLE: 'error.providerUnavailable',
  EMPTY_CITY: 'error.emptyCity',
  GEOLOCATION_UNAVAILABLE: 'error.geolocationUnavailable',
  GEOLOCATION_DENIED: 'error.geolocationDenied',
}

function getDashboardErrorCode(code: string): DashboardError['code'] {
  if (dashboardErrorCodes.includes(code as DashboardError['code'])) return code as DashboardError['code']

  return 'WEATHER_PROVIDER_UNAVAILABLE'
}

function createLocalizedDashboardError(input: DashboardErrorInput, language: Language): DashboardError {
  const messageKey = dashboardErrorMessageKeys[input.code]

  return {
    code: input.code,
    messageKey,
    messageValues: input.messageValues,
    message: translateWeather({ language, key: messageKey, values: input.messageValues }),
  }
}

function createApiDashboardError(error: unknown): DashboardErrorInput {
  if (error instanceof WeatherApiError) return { code: getDashboardErrorCode(error.code) }

  return { code: 'WEATHER_PROVIDER_UNAVAILABLE' }
}

function createInitialDashboardState(): WeatherDashboardState {
  return {
    language: defaultLanguage,
    city: '',
    report: null,
    error: null,
    isLoading: false,
    geolocationStatus: 'idle',
    unitSystem: 'metric',
    statusKey: 'status.initial',
    statusText: translateWeather({ language: defaultLanguage, key: 'status.initial' }),
    lastSubmittedCity: '',
  }
}

export function useWeatherDashboard(weatherApi: WeatherApi = defaultWeatherApi): WeatherDashboardState & WeatherDashboardActions {
  const [state, setState] = useState<WeatherDashboardState>(createInitialDashboardState)
  const requestIdRef = useRef(0)

  function setCity(city: string) {
    setState((currentState) => ({ ...currentState, city }))
  }

  function setUnitSystem(input: { unitSystem: UnitSystem }) {
    setState((currentState) => ({ ...currentState, unitSystem: input.unitSystem }))
  }

  function setLanguage(language: Language) {
    setState((currentState) => ({
      ...currentState,
      language,
      error: currentState.error ? createLocalizedDashboardError(currentState.error, language) : null,
      statusText: translateWeather({ language, key: currentState.statusKey, values: currentState.statusValues }),
    }))
  }

  function startRequest(input: { statusKey: TranslationKey; statusValues?: TranslationValues }) {
    requestIdRef.current += 1
    const requestId = requestIdRef.current
    setState((currentState) => ({
      ...currentState,
      error: null,
      isLoading: true,
      statusKey: input.statusKey,
      statusValues: input.statusValues,
      statusText: translateWeather({ language: currentState.language, key: input.statusKey, values: input.statusValues }),
    }))
    return requestId
  }

  function completeRequest(input: { requestId: number; report: WeatherReport; city?: string; geolocationStatus?: WeatherDashboardState['geolocationStatus'] }) {
    if (input.requestId !== requestIdRef.current) return

    const locationLabel = formatLocation(input.report.location)
    setState((currentState) => ({
      ...currentState,
      report: input.report,
      error: null,
      isLoading: false,
      geolocationStatus: input.geolocationStatus ?? currentState.geolocationStatus,
      statusKey: 'status.updatedLocation',
      statusValues: { location: locationLabel },
      statusText: translateWeather({ language: currentState.language, key: 'status.updatedLocation', values: { location: locationLabel } }),
      lastSubmittedCity: input.city ?? currentState.lastSubmittedCity,
    }))
  }

  function failRequest(input: { requestId: number; error: DashboardErrorInput; geolocationStatus?: WeatherDashboardState['geolocationStatus'] }) {
    if (input.requestId !== requestIdRef.current) return

    setState((currentState) => {
      const error = createLocalizedDashboardError(input.error, currentState.language)
      return {
        ...currentState,
        error,
        isLoading: false,
        geolocationStatus: input.geolocationStatus ?? currentState.geolocationStatus,
        statusKey: error.messageKey,
        statusValues: error.messageValues,
        statusText: error.message,
      }
    })
  }

  async function searchCity() {
    const city = state.city.trim()

    if (!city) {
      setState((currentState) => {
        const error = createLocalizedDashboardError({ code: 'EMPTY_CITY' }, currentState.language)
        return { ...currentState, error, statusKey: error.messageKey, statusText: error.message }
      })
      return
    }

    if (state.isLoading && city.toLowerCase() === state.lastSubmittedCity.toLowerCase()) return

    const requestId = startRequest({ statusKey: 'status.loadingCity', statusValues: { city } })
    setState((currentState) => ({ ...currentState, lastSubmittedCity: city }))

    try {
      const report = await weatherApi.getWeatherByCity(city)
      completeRequest({ requestId, report, city })
    } catch (error) {
      failRequest({ requestId, error: createApiDashboardError(error) })
    }
  }

  async function loadCoordinates(coordinates: Coordinates, requestId: number) {
    try {
      const report = await weatherApi.getWeatherByCoordinates(coordinates)
      completeRequest({ requestId, report, geolocationStatus: 'resolved' })
    } catch (error) {
      failRequest({ requestId, error: createApiDashboardError(error), geolocationStatus: 'failed' })
    }
  }

  function requestGeolocation() {
    if (!navigator.geolocation) {
      setState((currentState) => {
        const error = createLocalizedDashboardError({ code: 'GEOLOCATION_UNAVAILABLE' }, currentState.language)
        return { ...currentState, error, geolocationStatus: 'unsupported', statusKey: error.messageKey, statusText: error.message }
      })
      return
    }

    const requestId = startRequest({ statusKey: 'status.loadingLocation' })
    setState((currentState) => ({ ...currentState, geolocationStatus: 'locating' }))

    navigator.geolocation.getCurrentPosition(
      (position) => {
        void loadCoordinates(
          {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          requestId,
        )
      },
      () => {
        failRequest({
          requestId,
          error: { code: 'GEOLOCATION_DENIED' },
          geolocationStatus: 'denied',
        })
      },
      { enableHighAccuracy: false, timeout: geolocationTimeoutMs },
    )
  }

  return {
    ...state,
    setCity,
    setUnitSystem,
    setLanguage,
    searchCity,
    requestGeolocation,
  }
}
