import { conditionToneClasses } from '@/constants/weather'
import type { UnitSystem } from '@/types/UnitSystem'
import type { WeatherReport } from '@/types/weather'
import { formatLocation, formatObservedTime, getConditionTone } from '@/utils/weatherFormatting'
import { formatWeatherDisplay } from '@/utils/weatherValueFormatter'
import { WeatherMetricGrid } from './WeatherMetricGrid'

interface CurrentWeatherSummaryProps {
  report: WeatherReport
  unitSystem: UnitSystem
  getUpdatedLabel(time: string): string
  metricLabels: {
    feelsLike: string
    humidity: string
    wind: string
    precipitation: string
  }
  unavailableLabel: string
}

export function CurrentWeatherSummary({ report, unitSystem, getUpdatedLabel, metricLabels, unavailableLabel }: CurrentWeatherSummaryProps) {
  const conditionTone = getConditionTone(report.current.conditionLabel)
  const temperature = formatWeatherDisplay({ value: report.current.temperatureCelsius, sourceUnit: 'celsius', unitSystem, unavailableLabel })

  return (
    <section className="rounded-[8px] bg-[#121212] p-4 shadow-[rgba(0,0,0,0.3)_0px_8px_8px]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#b3b3b3]">{formatLocation(report.location)}</p>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <p className="text-6xl font-bold leading-none text-white">{temperature}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[1.4px] ${conditionToneClasses[conditionTone]}`}>
              {report.current.conditionLabel}
            </span>
          </div>
        </div>
        <p className="text-sm font-semibold text-[#b3b3b3]">{getUpdatedLabel(formatObservedTime(report.current.observedAt))}</p>
      </div>
      <div className="mt-5">
        <WeatherMetricGrid current={report.current} unitSystem={unitSystem} labels={metricLabels} unavailableLabel={unavailableLabel} />
      </div>
    </section>
  )
}
