import type {
  ForecastResponse,
  GeocodingResponse,
  GeocodingResult,
  Units,
  WeatherData,
} from '../types';
import { getCurrentDate } from '../utils/helpers';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function getCoordinates(city: string, signal?: AbortSignal): Promise<GeocodingResult> {
  let result: GeocodingResult | undefined;

  try {
    const res = await fetch(
      `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en`,
      { signal },
    );

    if (!res.ok) throw new Error();

    const data: GeocodingResponse = await res.json();
    result = data.results?.[0];
  } catch {
    throw new Error('Could not reach the weather service. Please try again.');
  }

  if (!result) throw new Error(`City "${city}" not found.`);

  return result;
}

export async function getWeather(
  location: Pick<GeocodingResult, 'latitude' | 'longitude'>,
  units: Units = 'metric',
  signal?: AbortSignal,
): Promise<WeatherData> {
  const isImperial = units === 'imperial';

  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: isImperial ? 'fahrenheit' : 'celsius',
    timezone: 'auto',
  });

  try {
    const res = await fetch(`${FORECAST_URL}?${params}`, { signal });
    if (!res.ok) throw new Error();
    const data: ForecastResponse = await res.json();
    return toWeatherData(data);
  } catch {
    throw new Error('Could not load weather data. Please try again.');
  }
}

export function toWeatherData(forecast: ForecastResponse): WeatherData {
  return {
    tempUnits: forecast.current_units.temperature_2m,
    temp: forecast.current.temperature_2m,
    code: forecast.current.weather_code,
    fetchedAt: getCurrentDate(),
  };
}
