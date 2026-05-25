export interface DailyForecast {
  date: string;
  weekday: string;
  highCelsius: number;
  lowCelsius: number;
  precipitationProbabilityPercent?: number;
  precipitationMm?: number;
  conditionCode?: number;
  conditionLabel: string;
}
