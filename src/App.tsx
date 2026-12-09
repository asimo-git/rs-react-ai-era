import { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar';
import type { CurrentWeather, WeatherParams } from './types';
import { getCoordinates, getWeather } from './services/weather';
import { WeatherCard } from './components/WeatherCard';
import { getCurrentDate } from './utils/helpers';

export function App() {
  const [weatherParams, setWeatherParams] = useState<WeatherParams | null>(null);
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather>({ status: 'idle' });

  useEffect(() => {
    if (!weatherParams) return;

    const controller = new AbortController();
    const fetchWeather = async () => {
      try {
        setCurrentWeather({ status: 'loading' });
        const coordinates = await getCoordinates(weatherParams.city, controller.signal);
        const weather = await getWeather(coordinates, weatherParams.units, controller.signal);

        setCurrentWeather({
          status: 'success',
          city: coordinates.name,
          weather: {
            tempUnits: weather.current_units.temperature_2m,
            temp: weather.current.temperature_2m,
            code: weather.current.weather_code,
            fetchedAt: getCurrentDate(),
          },
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        setCurrentWeather({ status: 'error', error: (error as Error).message });
      }
    };

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [weatherParams]);

  return (
    <div className="app-container flex-column">
      <header>
        <h1>Weather Dashboard</h1>
        <SearchBar onSearch={setWeatherParams} isLoading={currentWeather.status === 'loading'} />
      </header>
      <main>
        <WeatherCard currentWeather={currentWeather} />
      </main>
    </div>
  );
}
