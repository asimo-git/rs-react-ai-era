export interface WeatherParams {
  city: string;
  units: Units;
}

export type Units = 'metric' | 'imperial';
