import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Sun, type LucideIcon } from 'lucide-react'
import type { DailyForecast } from '@/types/weather'
import { getConditionTone } from '@/utils/weatherFormatting'

export type ForecastConditionTone = 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog' | 'default'

export interface ForecastConditionIcon {
  Icon: LucideIcon
  label: string
  tone: ForecastConditionTone
}

const fallbackConditionLabel = 'Weather condition unavailable'

const iconByTone: Record<ForecastConditionTone, LucideIcon> = {
  clear: Sun,
  cloudy: Cloud,
  rain: CloudRain,
  storm: CloudLightning,
  snow: CloudSnow,
  fog: CloudFog,
  default: CloudSun,
}

const toneByConditionCode = new Map<number, ForecastConditionTone>([
  [0, 'clear'],
  [1, 'clear'],
  [2, 'cloudy'],
  [3, 'cloudy'],
  [45, 'fog'],
  [48, 'fog'],
  [51, 'rain'],
  [53, 'rain'],
  [55, 'rain'],
  [56, 'rain'],
  [57, 'rain'],
  [61, 'rain'],
  [63, 'rain'],
  [65, 'rain'],
  [66, 'rain'],
  [67, 'rain'],
  [71, 'snow'],
  [73, 'snow'],
  [75, 'snow'],
  [77, 'snow'],
  [80, 'rain'],
  [81, 'rain'],
  [82, 'rain'],
  [85, 'snow'],
  [86, 'snow'],
  [95, 'storm'],
  [96, 'storm'],
  [99, 'storm'],
])

function getForecastTone(day: DailyForecast): ForecastConditionTone {
  const codeTone = day.conditionCode === undefined ? undefined : toneByConditionCode.get(day.conditionCode)

  return codeTone ?? getConditionTone(day.conditionLabel)
}

function getAccessibleConditionLabel(conditionLabel: string) {
  const trimmedLabel = conditionLabel.trim()

  return trimmedLabel.length > 0 ? trimmedLabel : fallbackConditionLabel
}

export function getForecastConditionIcon(day: DailyForecast): ForecastConditionIcon {
  const tone = getForecastTone(day) as ForecastConditionTone

  return {
    Icon: iconByTone[tone],
    label: getAccessibleConditionLabel(day.conditionLabel),
    tone,
  }
}
