import type { CurrentWeather } from '../types';
import { getWeatherByCode } from '../utils/weatherCodes';

export function WeatherCard({ currentWeather }: { currentWeather: CurrentWeather }) {
  switch (currentWeather.status) {
    case 'idle':
      return null;
    case 'loading':
      return (
        <section className="card flex-column" aria-busy="true">
          Loading...
        </section>
      );
    case 'error':
      return (
        <section className="card flex-column" role="alert">
          {currentWeather.error}
        </section>
      );
    case 'success': {
      const { city, weather } = currentWeather;
      return (
        <section className="card flex-column" aria-label={`Weather in ${city}`}>
          <h2>{city}</h2>
          <p>
            Temperature: {weather.temp} {weather.tempUnits}
          </p>
          <p>{getWeatherByCode(weather.code)}</p>
          <p>Updated: {weather.fetchedAt}</p>
        </section>
      );
    }
    default: {
      const exhaustive: never = currentWeather;
      return exhaustive;
    }
  }
}
