import type { ReactNode } from 'react';
import type { Status, WeatherData } from '../types';
import { getWeatherByCode } from '../utils/weatherCodes';

export interface WeatherCardData {
  name?: string;
  status: Status;
  weather?: WeatherData;
  error?: string;
}

interface WeatherCardProps {
  data: WeatherCardData;
  children?: ReactNode;
}

export function WeatherCard({ data, children }: WeatherCardProps) {
  const { name, status, weather, error } = data;

  if (status === 'idle' && !name) return null;

  return (
    <section
      className="card flex-row"
      aria-busy={status === 'loading'}
      aria-label={name ? `Weather in ${name}` : undefined}
    >
      <div className="flex-column">
        {name && <h3>{name}</h3>}
        {status === 'loading' && <p>Loading...</p>}
        {status === 'error' && <p role="alert">{error}</p>}
        {weather && (status === 'success' || status === 'idle') && (
          <>
            <p>
              Temperature: {weather.temp} {weather.tempUnits}
            </p>
            <p>{getWeatherByCode(weather.code)}</p>
            <p>Updated: {weather.fetchedAt}</p>
          </>
        )}
      </div>
      {children && <div className="flex-row">{children}</div>}
    </section>
  );
}
