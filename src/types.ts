export interface WeatherParams {
  city: string;
  units: Units;
}

export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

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
  | { status: 'success'; city: string; weather: WeatherData }
  | { status: 'error'; error: string };
