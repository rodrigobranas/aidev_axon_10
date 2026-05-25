import type { HourlyTemperature } from '@/types/weather'

const chartWidth = 640
const chartHeight = 220
const chartPadding = {
  top: 18,
  right: 16,
  bottom: 34,
  left: 38,
}
const minimumTemperatureRange = 4
const visualTickInterval = 6

export const hourlyTemperatureChartViewBox = `0 0 ${chartWidth} ${chartHeight}`

export interface HourlyTemperatureChartPoint {
  hour: string
  temperatureCelsius: number
  x: number
  y: number
  isVisualTick: boolean
}

function getTemperatureDomain(hourlyTemperatures: HourlyTemperature[]) {
  const temperatures = hourlyTemperatures.map((entry) => entry.temperatureCelsius)
  const minTemperature = Math.min(...temperatures)
  const maxTemperature = Math.max(...temperatures)
  const range = Math.max(maxTemperature - minTemperature, minimumTemperatureRange)
  const rangePadding = range * 0.15

  return {
    min: minTemperature - rangePadding,
    max: maxTemperature + rangePadding,
  }
}

export function buildHourlyChartPoints(hourlyTemperatures: HourlyTemperature[]) {
  const domain = getTemperatureDomain(hourlyTemperatures)
  const plotWidth = chartWidth - chartPadding.left - chartPadding.right
  const plotHeight = chartHeight - chartPadding.top - chartPadding.bottom
  const lastIndex = Math.max(hourlyTemperatures.length - 1, 1)

  return hourlyTemperatures.map((entry, index) => {
    const x = chartPadding.left + (plotWidth * index) / lastIndex
    const temperatureRatio = (entry.temperatureCelsius - domain.min) / (domain.max - domain.min)
    const y = chartPadding.top + plotHeight - (plotHeight * temperatureRatio)

    return {
      hour: entry.hour,
      temperatureCelsius: entry.temperatureCelsius,
      x,
      y,
      isVisualTick: index % visualTickInterval === 0 || index === hourlyTemperatures.length - 1,
    }
  })
}

export function buildHourlyChartPath(points: HourlyTemperatureChartPoint[]) {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ')
}
