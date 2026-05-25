import type { UnitSystem } from '@/types/UnitSystem'
import type { DailyForecast } from '@/types/weather'
import { getForecastConditionIcon } from '@/utils/forecastConditionIcon'
import { formatWeatherDisplay } from '@/utils/weatherValueFormatter'

interface ForecastListProps {
  forecast: DailyForecast[]
  unitSystem: UnitSystem
  heading: string
  unavailableLabel: string
}

export function ForecastList({ forecast, unitSystem, heading, unavailableLabel }: ForecastListProps) {
  return (
    <section aria-labelledby="forecast-heading" className="rounded-[8px] bg-[#121212] p-4">
      <h2 id="forecast-heading" className="text-lg font-bold text-white">
        {heading}
      </h2>
      <div className="mt-4 grid gap-2 md:grid-cols-2 xl:grid-cols-7">
        {forecast.map((day) => {
          const { Icon, label, tone } = getForecastConditionIcon(day)
          const highTemperature = formatWeatherDisplay({ value: day.highCelsius, sourceUnit: 'celsius', unitSystem, unavailableLabel })
          const lowTemperature = formatWeatherDisplay({ value: day.lowCelsius, sourceUnit: 'celsius', unitSystem, unavailableLabel })

          return (
            <article key={day.date} className="grid min-h-32 place-items-center rounded-[8px] bg-[#1f1f1f] p-3 text-center">
              <p className="text-sm font-bold text-white">{day.weekday}</p>
              <Icon role="img" aria-label={label} data-forecast-tone={tone} className="my-4 size-8 text-[#1ed760]" />
              <p className="text-base font-bold text-white">
                {highTemperature} / {lowTemperature}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
