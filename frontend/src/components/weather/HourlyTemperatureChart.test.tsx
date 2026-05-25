import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { hourlyTemperatureFixtures } from '@/test/weatherFixtures'
import { formatWeatherDisplay } from '@/utils/weatherValueFormatter'
import { buildDashboardCopy } from '@/views/weatherDashboardCopy'
import { HourlyTemperatureChart } from './HourlyTemperatureChart'

function renderChart(input: { unitSystem?: 'metric' | 'imperial'; hourlyTemperatures?: typeof hourlyTemperatureFixtures } = {}) {
  const copy = buildDashboardCopy('en')
  const unitSystem = input.unitSystem ?? 'metric'

  render(
    <HourlyTemperatureChart
      hourlyTemperatures={input.hourlyTemperatures ?? hourlyTemperatureFixtures}
      unitSystem={unitSystem}
      heading={copy.chart.heading}
      summary={copy.chart.summary}
      unavailableMessage={copy.chart.unavailableMessage}
      unavailableLabel={copy.unavailableLabel}
      getPointLabel={copy.chart.getPointLabel}
    />,
  )
}

function getPointLabel(input: { hour: string; temperatureCelsius: number; unitSystem: 'metric' | 'imperial' }) {
  const copy = buildDashboardCopy('en')
  const temperature = formatWeatherDisplay({
    value: input.temperatureCelsius,
    sourceUnit: 'celsius',
    unitSystem: input.unitSystem,
    unavailableLabel: copy.unavailableLabel,
  })

  return copy.chart.getPointLabel({ hour: input.hour, temperature })
}

describe('HourlyTemperatureChart', () => {
  it('renders the chart heading and all exact hourly accessible labels', () => {
    // Arrange / Act
    renderChart()

    // Assert
    expect(screen.getByRole('heading', { name: "Today's hourly forecast" })).toBeInTheDocument()
    for (const entry of hourlyTemperatureFixtures) {
      expect(screen.getByLabelText(getPointLabel({ ...entry, unitSystem: 'metric' }))).toBeInTheDocument()
    }
  })

  it('allows hourly chart points to receive keyboard focus', async () => {
    // Arrange
    const user = userEvent.setup()
    renderChart()

    // Act
    await user.tab()

    // Assert
    expect(screen.getByLabelText(getPointLabel({ ...hourlyTemperatureFixtures[0], unitSystem: 'metric' }))).toHaveFocus()
  })

  it('displays Celsius labels when metric units are active', () => {
    // Arrange / Act
    renderChart({ unitSystem: 'metric' })

    // Assert
    expect(screen.getByLabelText(getPointLabel({ ...hourlyTemperatureFixtures[10], unitSystem: 'metric' }))).toBeInTheDocument()
  })

  it('displays Fahrenheit labels when imperial units are active', () => {
    // Arrange / Act
    renderChart({ unitSystem: 'imperial' })

    // Assert
    expect(screen.getByLabelText(getPointLabel({ ...hourlyTemperatureFixtures[10], unitSystem: 'imperial' }))).toBeInTheDocument()
  })

  it('shows an unavailable state when hourly temperatures are empty', () => {
    // Arrange / Act
    renderChart({ hourlyTemperatures: [] })

    // Assert
    expect(screen.getByRole('status')).toHaveTextContent('Hourly temperature data is not available for this location.')
  })
})
