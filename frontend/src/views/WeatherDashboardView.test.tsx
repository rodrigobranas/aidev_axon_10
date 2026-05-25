import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { WeatherApi } from '@/types/weather'
import { createWeatherReportFixture } from '@/test/weatherFixtures'
import { WeatherDashboardView } from './WeatherDashboardView'
import { buildDashboardCopy } from './weatherDashboardCopy'

function createWeatherApiMock(): WeatherApi {
  return {
    getWeatherByCity: vi.fn().mockResolvedValue(createWeatherReportFixture()),
    getWeatherByCoordinates: vi.fn().mockResolvedValue(createWeatherReportFixture()),
  }
}

async function searchForBerlin(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('City'), 'Berlin')
  await user.click(screen.getByRole('button', { name: /search/i }))
  await waitFor(() => expect(screen.getByText('Berlin, Berlin, Germany')).toBeInTheDocument())
}

describe('WeatherDashboardView', () => {
  it('builds English chart copy for future hourly rendering', () => {
    // Arrange / Act
    const copy = buildDashboardCopy('en')

    // Assert
    expect(copy.chart.heading).toBe("Today's hourly forecast")
    expect(copy.chart.summary).toBe('24-hour temperature forecast for the current day.')
    expect(copy.chart.unavailableMessage).toBe('Hourly temperature data is not available for this location.')
    expect(copy.chart.getPointLabel({ hour: '10:00', temperature: '19 °C' })).toBe('Temperature at 10:00: 19 °C')
  })

  it('builds Spanish chart copy for future hourly rendering', () => {
    // Arrange / Act
    const copy = buildDashboardCopy('es')

    // Assert
    expect(copy.chart.heading).toBe('Pronostico por hora de hoy')
    expect(copy.chart.summary).toBe('Pronostico de temperatura de 24 horas para el dia actual.')
    expect(copy.chart.unavailableMessage).toBe('Los datos de temperatura por hora no estan disponibles para esta ubicacion.')
    expect(copy.chart.getPointLabel({ hour: '10:00', temperature: '19 °C' })).toBe('Temperatura a las 10:00: 19 °C')
  })

  it('renders English dashboard copy and language control by default', () => {
    // Arrange
    const weatherApi = createWeatherApiMock()

    // Act
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Assert
    expect(screen.getByRole('heading', { name: 'Local forecast' })).toBeInTheDocument()
    expect(screen.getByText('Find a forecast')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Dashboard language' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement.lang).toBe('en')
  })

  it('switches visible dashboard copy to Spanish and back to English', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.click(screen.getByRole('button', { name: 'ES' }))

    // Assert
    expect(screen.getByRole('heading', { name: 'Pronostico local' })).toBeInTheDocument()
    expect(screen.getByLabelText('Ciudad')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('es')

    // Act
    await user.click(screen.getByRole('button', { name: 'EN' }))

    // Assert
    expect(screen.getByRole('heading', { name: 'Local forecast' })).toBeInTheDocument()
    expect(screen.getByLabelText('City')).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
  })

  it('shows metric as the default selected unit before a search', () => {
    // Arrange
    const weatherApi = createWeatherApiMock()

    // Act
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Assert
    expect(screen.getByRole('radio', { name: 'Metric' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Imperial' })).not.toBeChecked()
  })

  it('shows accessible validation when the city input is empty', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.click(screen.getByRole('button', { name: /search/i }))

    // Assert
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a city to get the weather.')
    expect(weatherApi.getWeatherByCity).not.toHaveBeenCalled()
  })

  it('uses the active language for future validation states', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.click(screen.getByRole('button', { name: 'ES' }))
    await user.click(screen.getByRole('button', { name: 'Buscar' }))

    // Assert
    expect(screen.getByRole('alert')).toHaveTextContent('Ingresa una ciudad para obtener el clima.')
    expect(weatherApi.getWeatherByCity).not.toHaveBeenCalled()
  })

  it('switches unit state without submitting another weather request', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.type(screen.getByLabelText('City'), 'Berlin')
    await user.click(screen.getByRole('button', { name: /search/i }))
    await waitFor(() => expect(weatherApi.getWeatherByCity).toHaveBeenCalledTimes(1))
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))

    // Assert
    expect(screen.getByRole('radio', { name: 'Imperial' })).toBeChecked()
    expect(weatherApi.getWeatherByCity).toHaveBeenCalledTimes(1)
  })

  it('preserves pre-search unit selection after future results load', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))
    await user.type(screen.getByLabelText('City'), 'Berlin')
    await user.click(screen.getByRole('button', { name: /search/i }))

    // Assert
    await waitFor(() => expect(screen.getByText('Berlin, Berlin, Germany')).toBeInTheDocument())
    expect(screen.getByRole('radio', { name: 'Imperial' })).toBeChecked()
    expect(screen.getByText('67 °F')).toBeInTheDocument()
  })

  it('renders metric current metrics and seven forecast entries after city search', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await searchForBerlin(user)

    // Assert
    expect(screen.getByText('Feels like')).toBeInTheDocument()
    expect(screen.getAllByText('19 °C')).toHaveLength(2)
    expect(screen.getByText('61 %')).toBeInTheDocument()
    expect(screen.getByText('11 km/h')).toBeInTheDocument()
    expect(screen.getByText('0 mm')).toBeInTheDocument()
    expect(screen.getByText('Humidity')).toBeInTheDocument()
    expect(screen.getByText('Wind')).toBeInTheDocument()
    expect(screen.getByText('Precipitation')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Seven-day forecast' })).toBeInTheDocument()
    const forecast = screen.getByRole('region', { name: 'Seven-day forecast' })
    expect(within(forecast).getAllByRole('article')).toHaveLength(7)
    expect(within(forecast).getByText('Thu')).toBeInTheDocument()
    expect(within(forecast).getByText('21 °C / 12 °C')).toBeInTheDocument()
    expect(within(forecast).getByRole('img', { name: 'Clear sky' })).toBeInTheDocument()
    expect(within(forecast).getByRole('img', { name: 'Slight rain' })).toBeInTheDocument()
    expect(within(forecast).queryByText(/2026-05-/)).not.toBeInTheDocument()
    expect(within(forecast).queryByText('Rain 1.2 mm')).not.toBeInTheDocument()
    expect(within(forecast).queryByText(/Precipitation/i)).not.toBeInTheDocument()
    expect(within(forecast).queryByText('Clear sky')).not.toBeInTheDocument()
    expect(within(forecast).queryByText('Slight rain')).not.toBeInTheDocument()
  })

  it('renders current summary before the hourly chart and the hourly chart before the seven-day forecast', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await searchForBerlin(user)

    // Assert
    const currentSection = screen.getByText('Berlin, Berlin, Germany').closest('section')
    const chartSection = screen.getByRole('heading', { name: "Today's hourly forecast" }).closest('section')
    const forecastSection = screen.getByRole('heading', { name: 'Seven-day forecast' }).closest('section')

    expect(currentSection?.compareDocumentPosition(chartSection as Element)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(chartSection?.compareDocumentPosition(forecastSection as Element)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('updates loaded dashboard labels to Spanish without changing provider data or making another request', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)
    await searchForBerlin(user)

    // Act
    await user.click(screen.getByRole('button', { name: 'ES' }))

    // Assert
    expect(screen.getByText('Berlin, Berlin, Germany')).toBeInTheDocument()
    expect(screen.getAllByText('Partly cloudy').length).toBeGreaterThan(0)
    expect(screen.getByText('Sensacion termica')).toBeInTheDocument()
    expect(screen.getByText('Humedad')).toBeInTheDocument()
    expect(screen.getByText('Viento')).toBeInTheDocument()
    expect(screen.getByText('Precipitacion')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Pronostico de siete dias' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Pronostico por hora de hoy' })).toBeInTheDocument()
    expect(screen.getByLabelText('Temperatura a las 10:00: 13 °C')).toBeInTheDocument()
    const forecast = screen.getByRole('region', { name: 'Pronostico de siete dias' })
    expect(within(forecast).getAllByRole('article')).toHaveLength(7)
    expect(within(forecast).getByRole('img', { name: 'Slight rain' })).toBeInTheDocument()
    expect(within(forecast).queryByText('Lluvia 1.2 mm')).not.toBeInTheDocument()
    expect(within(forecast).queryByText('Slight rain')).not.toBeInTheDocument()
    expect(screen.getByDisplayValue('Berlin')).toBeInTheDocument()
    expect(weatherApi.getWeatherByCity).toHaveBeenCalledTimes(1)
  })

  it('switches loaded dashboard units and language without another weather request', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)
    await searchForBerlin(user)

    // Act
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))
    await user.click(screen.getByRole('button', { name: 'ES' }))

    // Assert
    expect(screen.getByRole('radio', { name: 'Imperial' })).toBeChecked()
    expect(screen.getByRole('heading', { name: 'Pronostico local' })).toBeInTheDocument()
    expect(screen.getByText('67 °F')).toBeInTheDocument()
    expect(screen.getByLabelText('Temperatura a las 10:00: 55 °F')).toBeInTheDocument()
    expect(screen.queryByText('Lluvia 0.05 in')).not.toBeInTheDocument()
    expect(weatherApi.getWeatherByCity).toHaveBeenCalledTimes(1)
  })

  it('updates current and forecast values to imperial without changing descriptive content', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = createWeatherApiMock()
    render(<WeatherDashboardView weatherApi={weatherApi} />)
    await searchForBerlin(user)

    // Act
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))

    // Assert
    expect(screen.getByRole('radio', { name: 'Imperial' })).toBeChecked()
    expect(screen.getByText('67 °F')).toBeInTheDocument()
    expect(screen.getByText('66 °F')).toBeInTheDocument()
    expect(screen.getByText('7 mph')).toBeInTheDocument()
    expect(screen.getByText('0 in')).toBeInTheDocument()
    expect(screen.getByText('70 °F / 54 °F')).toBeInTheDocument()
    expect(screen.getByLabelText('Temperature at 10:00: 55 °F')).toBeInTheDocument()
    expect(screen.queryByText('Rain 0.05 in')).not.toBeInTheDocument()
    expect(screen.getByText('61 %')).toBeInTheDocument()
    expect(screen.getAllByText('Partly cloudy').length).toBeGreaterThan(0)
    expect(screen.getByText('Berlin, Berlin, Germany')).toBeInTheDocument()
    expect(screen.queryByText('11 km/h')).not.toBeInTheDocument()
    expect(screen.queryByText('Rain 1.2 mm')).not.toBeInTheDocument()
    expect(weatherApi.getWeatherByCity).toHaveBeenCalledTimes(1)
  })

  it('keeps unavailable forecast precipitation out of compact forecast cards', async () => {
    // Arrange
    const user = userEvent.setup()
    const report = createWeatherReportFixture({
      forecast: [
        { date: '2026-05-21', weekday: 'Thu', highCelsius: 21, lowCelsius: 12, conditionCode: 2, conditionLabel: 'Partly cloudy' },
      ],
    })
    const weatherApi = {
      getWeatherByCity: vi.fn().mockResolvedValue(report),
      getWeatherByCoordinates: vi.fn().mockResolvedValue(report),
    } satisfies WeatherApi
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))
    await searchForBerlin(user)

    // Assert
    const forecast = screen.getByRole('region', { name: 'Seven-day forecast' })
    expect(within(forecast).getByText('70 °F / 54 °F')).toBeInTheDocument()
    expect(within(forecast).getByRole('img', { name: 'Partly cloudy' })).toBeInTheDocument()
    expect(within(forecast).queryByText('Rain Not reported')).not.toBeInTheDocument()
  })

  it('shows an unavailable hourly chart state without hiding current weather or forecast', async () => {
    // Arrange
    const user = userEvent.setup()
    const report = createWeatherReportFixture({ hourlyTemperatures: [] })
    const weatherApi = {
      getWeatherByCity: vi.fn().mockResolvedValue(report),
      getWeatherByCoordinates: vi.fn().mockResolvedValue(report),
    } satisfies WeatherApi
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await searchForBerlin(user)

    // Assert
    expect(screen.getByText('Berlin, Berlin, Germany')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: "Today's hourly forecast" })).toBeInTheDocument()
    expect(screen.getByText('Hourly temperature data is not available for this location.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Seven-day forecast' })).toBeInTheDocument()
  })

  it('keeps validation, loading, and empty states understandable with imperial selected', async () => {
    // Arrange
    const user = userEvent.setup()
    let resolveReport: (report: ReturnType<typeof createWeatherReportFixture>) => void = () => undefined
    const weatherApi = {
      getWeatherByCity: vi.fn().mockReturnValue(new Promise((resolve) => {
        resolveReport = resolve
      })),
      getWeatherByCoordinates: vi.fn().mockResolvedValue(createWeatherReportFixture()),
    } satisfies WeatherApi
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))

    // Assert
    expect(screen.getByText('Find a forecast')).toBeInTheDocument()

    // Act
    await user.click(screen.getByRole('button', { name: /search/i }))

    // Assert
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a city to get the weather.')

    // Act
    await user.type(screen.getByLabelText('City'), 'Berlin')
    await user.click(screen.getByRole('button', { name: /search/i }))

    // Assert
    expect(screen.getByRole('heading', { name: 'Loading weather' })).toBeInTheDocument()

    // Cleanup
    resolveReport(createWeatherReportFixture())
    await waitFor(() => expect(screen.getByText('Berlin, Berlin, Germany')).toBeInTheDocument())
  })

  it('keeps provider error state understandable with imperial selected', async () => {
    // Arrange
    const user = userEvent.setup()
    const weatherApi = {
      getWeatherByCity: vi.fn().mockRejectedValue(new Error('Network unavailable')),
      getWeatherByCoordinates: vi.fn().mockResolvedValue(createWeatherReportFixture()),
    } satisfies WeatherApi
    render(<WeatherDashboardView weatherApi={weatherApi} />)

    // Act
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))
    await user.type(screen.getByLabelText('City'), 'Berlin')
    await user.click(screen.getByRole('button', { name: /search/i }))

    // Assert
    const alert = await screen.findByRole('alert')
    expect(within(alert).getByRole('heading', { name: 'Weather request issue' })).toBeInTheDocument()
  })
})
