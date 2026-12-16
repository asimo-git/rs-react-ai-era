export interface WeatherParams {
  city: string;
  units: Units;
}

export const UNITS = ['metric', 'imperial'] as const;
export type Units = (typeof UNITS)[number];

export const STATUSES = ['idle', 'loading', 'success', 'error'] as const;
export type Status = (typeof STATUSES)[number];

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: WeatherData;
  status: Status;
  error?: string;
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  timezone?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface ForecastResponse {
  current: {
    time: string;
    interval: number;
    temperature_2m: number;
    weather_code: number;
  };
  current_units: {
    temperature_2m: string;
  };
}

export interface WeatherData {
  temp: number;
  tempUnits: string;
  code: number;
  fetchedAt: string;
}

export type CurrentWeather =
  | { status: 'idle' }
  | { status: 'loading' }
  | {
      id: string;
      status: 'success';
      name: string;
      latitude: number;
      longitude: number;
      units: Units;
      weather: WeatherData;
    }
  | { status: 'error'; error: string };
