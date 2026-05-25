import { conditionToneClasses } from '@/constants/weather'
import type { UnitSystem } from '@/types/UnitSystem'
import type { DailyForecast } from '@/types/weather'
import { getConditionTone } from '@/utils/weatherFormatting'
import { formatWeatherDisplay } from '@/utils/weatherValueFormatter'

interface ForecastListProps {
  forecast: DailyForecast[]
  unitSystem: UnitSystem
  heading: string
  getRainLabel(value: string): string
  unavailableLabel: string
}

export function ForecastList({ forecast, unitSystem, heading, getRainLabel, unavailableLabel }: ForecastListProps) {
  return (
    <section aria-labelledby="forecast-heading" className="rounded-[8px] bg-[#121212] p-4">
      <h2 id="forecast-heading" className="text-lg font-bold text-white">
        {heading}
      </h2>
      <div className="mt-4 grid gap-2 md:grid-cols-2 xl:grid-cols-7">
        {forecast.map((day) => {
          const conditionTone = getConditionTone(day.conditionLabel)
          const highTemperature = formatWeatherDisplay({ value: day.highCelsius, sourceUnit: 'celsius', unitSystem, unavailableLabel })
          const lowTemperature = formatWeatherDisplay({ value: day.lowCelsius, sourceUnit: 'celsius', unitSystem, unavailableLabel })
          const precipitation = formatWeatherDisplay({ value: day.precipitationMm, sourceUnit: 'millimeters', unitSystem, unavailableLabel })

          return (
            <article key={day.date} className="rounded-[8px] bg-[#1f1f1f] p-3">
              <p className="text-sm font-bold text-white">{day.weekday}</p>
              <p className="mt-1 text-xs text-[#b3b3b3]">{day.date}</p>
              <p className="mt-4 text-lg font-bold text-white">
                {highTemperature} / {lowTemperature}
              </p>
              <p className={`mt-3 inline-flex rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-[1.2px] ${conditionToneClasses[conditionTone]}`}>
                {day.conditionLabel}
              </p>
              <p className="mt-3 text-xs font-semibold text-[#b3b3b3]">{getRainLabel(precipitation)}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
