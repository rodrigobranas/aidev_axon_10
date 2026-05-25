import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { WeatherApi } from '@/types/weather'
import { createWeatherReportFixture } from '@/test/weatherFixtures'
import { useWeatherDashboard } from './useWeatherDashboard'

function createWeatherApiMock(): WeatherApi {
  return {
    getWeatherByCity: vi.fn().mockResolvedValue(createWeatherReportFixture()),
    getWeatherByCoordinates: vi.fn().mockResolvedValue(createWeatherReportFixture()),
  }
}

function setGeolocationMock(geolocation: Geolocation | undefined) {
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: geolocation,
  })
}

describe('useWeatherDashboard', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    setGeolocationMock(undefined)
  })

  it('validates empty city input without calling the API', async () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    await act(async () => {
      await result.current.searchCity()
    })

    // Assert
    expect(result.current.error?.message).toBe('Enter a city to get the weather.')
    expect(weatherApi.getWeatherByCity).not.toHaveBeenCalled()
  })

  it('defaults to metric units in memory', () => {
    // Arrange
    const weatherApi = createWeatherApiMock()

    // Act
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Assert
    expect(result.current.unitSystem).toBe('metric')
  })

  it('defaults to English language in memory', () => {
    // Arrange
    const weatherApi = createWeatherApiMock()

    // Act
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Assert
    expect(result.current.language).toBe('en')
    expect(result.current.statusText).toBe('Search for a city to see current weather and the seven-day forecast.')
  })

  it('updates language without calling the weather API', () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.setLanguage('es'))

    // Assert
    expect(result.current.language).toBe('es')
    expect(result.current.statusText).toBe('Busca una ciudad para ver el clima actual y el pronostico de siete dias.')
    expect(weatherApi.getWeatherByCity).not.toHaveBeenCalled()
    expect(weatherApi.getWeatherByCoordinates).not.toHaveBeenCalled()
  })

  it('updates unit system without calling the weather API', () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.setUnitSystem({ unitSystem: 'imperial' }))

    // Assert
    expect(result.current.unitSystem).toBe('imperial')
    expect(weatherApi.getWeatherByCity).not.toHaveBeenCalled()
    expect(weatherApi.getWeatherByCoordinates).not.toHaveBeenCalled()
  })

  it('keeps a pre-search unit selection after loading future results', async () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.setUnitSystem({ unitSystem: 'imperial' }))
    act(() => result.current.setCity('Berlin'))
    await waitFor(() => expect(result.current.city).toBe('Berlin'))
    await act(async () => {
      await result.current.searchCity()
    })

    // Assert
    expect(result.current.unitSystem).toBe('imperial')
    expect(result.current.report?.location.name).toBe('Berlin')
  })

  it('prevents duplicate submissions while the same city is loading', async () => {
    // Arrange
    let resolveReport: (report: ReturnType<typeof createWeatherReportFixture>) => void = () => undefined
    const weatherApi = createWeatherApiMock()
    vi.mocked(weatherApi.getWeatherByCity).mockReturnValue(new Promise((resolve) => {
      resolveReport = resolve
    }))
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.setCity('Berlin'))
    await waitFor(() => expect(result.current.city).toBe('Berlin'))
    void act(() => {
      void result.current.searchCity()
    })
    await waitFor(() => expect(result.current.isLoading).toBe(true))
    await act(async () => {
      await result.current.searchCity()
    })

    // Assert
    expect(weatherApi.getWeatherByCity).toHaveBeenCalledTimes(1)

    // Cleanup
    await act(async () => {
      resolveReport(createWeatherReportFixture())
    })
  })

  it('announces updated results after a successful city search', async () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.setCity('Berlin'))
    await waitFor(() => expect(result.current.city).toBe('Berlin'))
    await act(async () => {
      await result.current.searchCity()
    })

    // Assert
    expect(result.current.report?.location.name).toBe('Berlin')
    expect(result.current.statusText).toBe('Weather updated for Berlin, Berlin, Germany.')
  })

  it('keeps loaded dashboard state when language changes', async () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.setCity('Berlin'))
    await waitFor(() => expect(result.current.city).toBe('Berlin'))
    await act(async () => {
      await result.current.searchCity()
    })
    act(() => result.current.setLanguage('es'))

    // Assert
    expect(result.current.city).toBe('Berlin')
    expect(result.current.report?.location.name).toBe('Berlin')
    expect(result.current.error).toBeNull()
    expect(result.current.geolocationStatus).toBe('idle')
    expect(result.current.lastSubmittedCity).toBe('Berlin')
    expect(result.current.statusText).toBe('Clima actualizado para Berlin, Berlin, Germany.')
    expect(weatherApi.getWeatherByCity).toHaveBeenCalledTimes(1)
  })

  it('keeps validation error state when language changes', async () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    await act(async () => {
      await result.current.searchCity()
    })
    act(() => result.current.setLanguage('es'))

    // Assert
    expect(result.current.error?.code).toBe('EMPTY_CITY')
    expect(result.current.error?.message).toBe('Ingresa una ciudad para obtener el clima.')
    expect(result.current.statusText).toBe('Ingresa una ciudad para obtener el clima.')
    expect(weatherApi.getWeatherByCity).not.toHaveBeenCalled()
  })

  it('handles unsupported browser geolocation', () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.requestGeolocation())

    // Assert
    expect(result.current.geolocationStatus).toBe('unsupported')
    expect(result.current.error?.code).toBe('GEOLOCATION_UNAVAILABLE')
  })

  it('handles denied browser geolocation without blocking manual search', async () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const getCurrentPosition = vi.fn((_success: (position: GeolocationPosition) => void, error: (positionError: GeolocationPositionError) => void) => {
      error({ code: 1, message: 'denied', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 })
    })
    setGeolocationMock({ getCurrentPosition } as unknown as Geolocation)
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.requestGeolocation())
    await waitFor(() => expect(result.current.geolocationStatus).toBe('denied'))
    act(() => result.current.setCity('Berlin'))
    await waitFor(() => expect(result.current.city).toBe('Berlin'))
    await act(async () => {
      await result.current.searchCity()
    })

    // Assert
    expect(weatherApi.getWeatherByCity).toHaveBeenCalledWith('Berlin')
    expect(result.current.report?.location.name).toBe('Berlin')
  })

  it('loads weather from granted browser geolocation', async () => {
    // Arrange
    const weatherApi = createWeatherApiMock()
    const getCurrentPosition = vi.fn((success: (position: GeolocationPosition) => void) => {
      success({ coords: { latitude: 52.52, longitude: 13.41 } } as GeolocationPosition)
    })
    setGeolocationMock({ getCurrentPosition } as unknown as Geolocation)
    const { result } = renderHook(() => useWeatherDashboard(weatherApi))

    // Act
    act(() => result.current.requestGeolocation())

    // Assert
    await waitFor(() => expect(result.current.geolocationStatus).toBe('resolved'))
    expect(weatherApi.getWeatherByCoordinates).toHaveBeenCalledWith({ latitude: 52.52, longitude: 13.41 })
  })
})
