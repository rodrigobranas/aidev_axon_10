import { Droplets, ThermometerSun, Umbrella, Wind } from 'lucide-react'
import type { UnitSystem } from '@/types/UnitSystem'
import type { CurrentWeather } from '@/types/weather'
import { formatWeatherDisplay } from '@/utils/weatherValueFormatter'

interface WeatherMetricGridProps {
  current: CurrentWeather
  unitSystem: UnitSystem
  labels: {
    feelsLike: string
    humidity: string
    wind: string
    precipitation: string
  }
  unavailableLabel: string
}

export function WeatherMetricGrid({ current, unitSystem, labels, unavailableLabel }: WeatherMetricGridProps) {
  const metrics = [
    { label: labels.feelsLike, value: formatWeatherDisplay({ value: current.feelsLikeCelsius, sourceUnit: 'celsius', unitSystem, unavailableLabel }), icon: ThermometerSun },
    { label: labels.humidity, value: formatWeatherDisplay({ value: current.humidityPercent, sourceUnit: 'percent', unitSystem, unavailableLabel }), icon: Droplets },
    { label: labels.wind, value: formatWeatherDisplay({ value: current.windSpeedKmh, sourceUnit: 'kilometersPerHour', unitSystem, unavailableLabel }), icon: Wind },
    { label: labels.precipitation, value: formatWeatherDisplay({ value: current.precipitationMm, sourceUnit: 'millimeters', unitSystem, unavailableLabel }), icon: Umbrella },
  ]

  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-[8px] bg-[#1f1f1f] p-3">
          <metric.icon className="mb-3 size-4 text-[#1ed760]" aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-[1.4px] text-[#b3b3b3]">{metric.label}</p>
          <p className="mt-1 text-base font-bold text-white">{metric.value}</p>
        </div>
      ))}
    </div>
  )
}
