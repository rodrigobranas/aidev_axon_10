import { GeocodingLocation } from '../services/types/GeocodingLocation';
import { OpenMeteoForecast } from '../services/types/OpenMeteoForecast';

const hourlyRecordCount = 24;

export function createHourlyTimesFixture(date = '2026-05-21') {
  return Array.from({ length: hourlyRecordCount }, (_, hour) => `${date}T${String(hour).padStart(2, '0')}:00`);
}

export function createHourlyTemperaturesFixture() {
  return Array.from({ length: hourlyRecordCount }, (_, hour) => 12 + hour * 0.5);
}

export function createLocationFixture(): GeocodingLocation {
  return {
    id: 1,
    name: 'Berlin',
    admin1: 'Berlin',
    country: 'Germany',
    latitude: 52.52,
    longitude: 13.41,
    timezone: 'Europe/Berlin',
  };
}

export function createForecastFixture(): OpenMeteoForecast {
  return {
    latitude: 52.52,
    longitude: 13.41,
    timezone: 'Europe/Berlin',
    current: {
      time: '2026-05-21T10:00',
      temperature_2m: 19.4,
      apparent_temperature: 18.8,
      relative_humidity_2m: 61,
      precipitation: 0,
      weather_code: 2,
      wind_speed_10m: 11.2,
    },
    daily: {
      time: ['2026-05-21', '2026-05-22', '2026-05-23', '2026-05-24', '2026-05-25', '2026-05-26', '2026-05-27'],
      temperature_2m_max: [21, 20, 19, 18, 22, 24, 23],
      temperature_2m_min: [12, 11, 10, 9, 13, 14, 15],
      precipitation_probability_max: [10, 20, 30, 40, 25, 15, 5],
      precipitation_sum: [0, 1.2, 0.4, 3.1, 0, 0, 0],
      weather_code: [2, 3, 61, 63, 1, 0, 2],
    },
    hourly: {
      time: createHourlyTimesFixture(),
      temperature_2m: createHourlyTemperaturesFixture(),
    },
  };
}
