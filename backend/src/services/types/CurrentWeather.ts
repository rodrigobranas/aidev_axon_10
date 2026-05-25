export interface CurrentWeather {
  temperatureCelsius: number;
  feelsLikeCelsius: number;
  humidityPercent: number;
  windSpeedKmh: number;
  precipitationMm: number;
  conditionCode?: number;
  conditionLabel: string;
  observedAt: string;
}
