import type { UnitSystem } from '@/types/UnitSystem'
import type { HourlyTemperature } from '@/types/weather'
import { buildHourlyChartPath, buildHourlyChartPoints, hourlyTemperatureChartViewBox } from '@/utils/hourlyTemperatureChart'
import { formatWeatherDisplay } from '@/utils/weatherValueFormatter'

interface HourlyTemperatureChartProps {
  hourlyTemperatures: HourlyTemperature[]
  unitSystem: UnitSystem
  heading: string
  summary: string
  unavailableMessage: string
  unavailableLabel: string
  getPointLabel(input: { hour: string; temperature: string }): string
}

function ChartUnavailableState({ message }: { message: string }) {
  return (
    <div className="mt-4 rounded-[8px] bg-[#1f1f1f] p-4 text-sm font-semibold text-[#b3b3b3]" role="status">
      {message}
    </div>
  )
}

function ChartPoint({ point, label }: { point: ReturnType<typeof buildHourlyChartPoints>[number]; label: string }) {
  return (
    <circle
      aria-label={label}
      className="fill-[#1ed760] outline-none focus:stroke-white"
      cx={point.x}
      cy={point.y}
      r="5"
      role="img"
      stroke="#121212"
      strokeWidth="2"
      tabIndex={0}
    />
  )
}

function ChartSvg({ labels, path, points, summary }: { labels: string[]; path: string; points: ReturnType<typeof buildHourlyChartPoints>; summary: string }) {
  return (
    <svg aria-label={summary} className="mt-4 block h-auto w-full max-w-full" role="img" viewBox={hourlyTemperatureChartViewBox}>
      <path d="M 38 186 H 624" stroke="#4d4d4d" strokeWidth="1" />
      <path d={path} fill="none" stroke="#1ed760" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      {points.map((point, index) => (
        <g key={point.hour}>
          <line aria-hidden="true" stroke="#2a2a2a" x1={point.x} x2={point.x} y1="18" y2="186" />
          {point.isVisualTick ? <text className="fill-[#b3b3b3] text-[12px] font-semibold" textAnchor="middle" x={point.x} y="210">{point.hour}</text> : null}
          <ChartPoint label={labels[index]} point={point} />
        </g>
      ))}
    </svg>
  )
}

export function HourlyTemperatureChart({ hourlyTemperatures, unitSystem, heading, summary, unavailableMessage, unavailableLabel, getPointLabel }: HourlyTemperatureChartProps) {
  const hasHourlyTemperatures = hourlyTemperatures.length > 0
  const points = hasHourlyTemperatures ? buildHourlyChartPoints(hourlyTemperatures) : []
  const labels = hourlyTemperatures.map((entry) => {
    const temperature = formatWeatherDisplay({ value: entry.temperatureCelsius, sourceUnit: 'celsius', unitSystem, unavailableLabel })
    return getPointLabel({ hour: entry.hour, temperature })
  })

  return (
    <section aria-labelledby="hourly-temperature-chart-heading" className="min-w-0 rounded-[8px] bg-[#121212] p-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold text-white" id="hourly-temperature-chart-heading">{heading}</h2>
        <p className="text-sm font-semibold text-[#b3b3b3]">{summary}</p>
      </div>
      {hasHourlyTemperatures ? <ChartSvg labels={labels} path={buildHourlyChartPath(points)} points={points} summary={summary} /> : <ChartUnavailableState message={unavailableMessage} />}
    </section>
  )
}
