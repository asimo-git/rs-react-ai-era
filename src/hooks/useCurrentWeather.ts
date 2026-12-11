import { useEffect, useState } from 'react';
import type { CurrentWeather, WeatherParams } from '../types';
import { getCoordinates, getWeather } from '../services/weather';

export function useCurrentWeather(weatherParams: WeatherParams | null) {
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather>({
    status: 'idle',
  });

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
          id: String(coordinates.id),
          name: coordinates.name,
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          units: weatherParams.units,
          weather,
        });
      } catch (error) {
        if (controller.signal.aborted) return;

        setCurrentWeather({
          status: 'error',
          error: (error as Error).message,
        });
      }
    };

    fetchWeather();

    return () => controller.abort();
  }, [weatherParams]);

  return currentWeather;
}
