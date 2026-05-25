import type { WeatherLocation } from '@/types/weather'

export function formatTemperature(value: number) {
  return `${Math.round(value)}°C`
}

export function formatMetric(value: number, unit: string) {
  return `${Math.round(value)} ${unit}`
}

export function formatPrecipitation(value: number | undefined) {
  if (value === undefined) return 'Not reported'
  return `${Number(value.toFixed(1))} mm`
}

export function formatLocation(location: WeatherLocation) {
  return [location.name, location.region, location.country].filter(Boolean).join(', ')
}

export function formatObservedTime(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

export function getConditionTone(conditionLabel: string) {
  const normalizedLabel = conditionLabel.toLowerCase()

  if (normalizedLabel.includes('clear')) return 'clear'
  if (normalizedLabel.includes('cloud')) return 'cloudy'
  if (normalizedLabel.includes('rain') || normalizedLabel.includes('drizzle')) return 'rain'
  if (normalizedLabel.includes('storm')) return 'storm'
  if (normalizedLabel.includes('snow')) return 'snow'
  if (normalizedLabel.includes('fog')) return 'fog'

  return 'default'
}
