export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'

export const weatherRequestTimeoutMs = 8000
export const geolocationTimeoutMs = 10000
export const forecastDayCount = 7

export const metricLabels = {
  temperature: 'C',
  humidity: '%',
  wind: 'km/h',
  precipitation: 'mm',
} as const

export const weatherMessages = {
  emptyCity: 'Enter a city to get the weather.',
  loadingCity: 'Loading weather for',
  loadingLocation: 'Loading weather for your location.',
  updated: 'Weather updated for',
  geolocationUnsupported: 'Browser location is not available here. Search by city instead.',
  geolocationDenied: 'Location access was not granted. City search is still available.',
  geolocationFailed: 'Unable to get your location right now. Search by city instead.',
  providerFailed: 'Weather service is currently unavailable. Try again shortly.',
  unknownError: 'Unable to load weather right now. Try again shortly.',
} as const

export const conditionToneClasses: Record<string, string> = {
  clear: 'bg-[#1ed760] text-black',
  cloudy: 'bg-[#cbcbcb] text-black',
  rain: 'bg-[#539df5] text-black',
  storm: 'bg-[#ffa42b] text-black',
  snow: 'bg-white text-black',
  fog: 'bg-[#7c7c7c] text-white',
  default: 'bg-[#252525] text-white',
}
