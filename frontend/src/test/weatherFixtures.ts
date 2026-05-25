import type { WeatherReport } from '@/types/weather'

export const hourlyTemperatureEntryCount = 24

const firstHourlyTemperature = 11

export const hourlyTemperatureFixtures = Array.from({ length: hourlyTemperatureEntryCount }, (_entry, hourIndex) => {
  const hour = hourIndex.toString().padStart(2, '0')

  return {
    time: `2026-05-21T${hour}:00`,
    hour: `${hour}:00`,
    temperatureCelsius: firstHourlyTemperature + Math.round(Math.sin(hourIndex / 3) * 4 + hourIndex / 4),
  }
})

export function createWeatherReportFixture(input: Partial<WeatherReport> = {}): WeatherReport {
  const report: WeatherReport = {
    location: {
      name: 'Berlin',
      region: 'Berlin',
      country: 'Germany',
      latitude: 52.52,
      longitude: 13.41,
      timezone: 'Europe/Berlin',
    },
    current: {
      temperatureCelsius: 19.4,
      feelsLikeCelsius: 18.8,
      humidityPercent: 61,
      windSpeedKmh: 11.2,
      precipitationMm: 0,
      conditionCode: 2,
      conditionLabel: 'Partly cloudy',
      observedAt: '2026-05-21T10:00:00.000Z',
    },
    forecast: [
      { date: '2026-05-21', weekday: 'Thu', highCelsius: 21, lowCelsius: 12, precipitationMm: 0, conditionCode: 0, conditionLabel: 'Clear sky' },
      { date: '2026-05-22', weekday: 'Fri', highCelsius: 20, lowCelsius: 11, precipitationMm: 1.2, conditionCode: 2, conditionLabel: 'Partly cloudy' },
      { date: '2026-05-23', weekday: 'Sat', highCelsius: 19, lowCelsius: 10, precipitationMm: 0.4, conditionCode: 61, conditionLabel: 'Slight rain' },
      { date: '2026-05-24', weekday: 'Sun', highCelsius: 18, lowCelsius: 9, precipitationMm: 3.1, conditionCode: 95, conditionLabel: 'Thunderstorm' },
      { date: '2026-05-25', weekday: 'Mon', highCelsius: 22, lowCelsius: 13, precipitationMm: 0, conditionCode: 71, conditionLabel: 'Slight snow fall' },
      { date: '2026-05-26', weekday: 'Tue', highCelsius: 24, lowCelsius: 14, precipitationMm: 0, conditionCode: 45, conditionLabel: 'Fog' },
      { date: '2026-05-27', weekday: 'Wed', highCelsius: 23, lowCelsius: 15, precipitationMm: 0, conditionCode: 999, conditionLabel: 'Unmapped condition' },
    ],
    hourlyTemperatures: hourlyTemperatureFixtures,
    source: {
      provider: 'open-meteo',
      retrievedAt: '2026-05-21T10:01:00.000Z',
    },
  }

  return { ...report, ...input }
}
