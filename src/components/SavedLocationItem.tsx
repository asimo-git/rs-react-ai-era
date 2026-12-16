import { type Dispatch, useEffect } from 'react';

import { getWeather } from '../services/weather';
import type { SavedLocation } from '../types';
import { WeatherCard } from './WeatherCard';
import type { SavedLocationsAction } from '../utils/savedLocationsReducer';

interface SavedLocationItemProps {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationsAction>;
}

export function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  const { id, latitude, longitude, units, status, name } = location;

  useEffect(() => {
    if (status !== 'loading') return;
    const controller = new AbortController();

    const fetchLocationWeather = async () => {
      try {
        const weather = await getWeather({ latitude, longitude }, units, controller.signal);
        dispatch({ type: 'REFETCH_SUCCESS', id, weather });
      } catch (err) {
        if (controller.signal.aborted) return;
        dispatch({
          type: 'REFETCH_ERROR',
          id,
          error: err instanceof Error ? err.message : 'Could not load weather data.',
        });
      }
    };

    fetchLocationWeather();

    return () => {
      controller.abort();
    };
  }, [id, latitude, longitude, units, status, dispatch]);

  return (
    <li>
      <WeatherCard data={location}>
        <button
          type="button"
          aria-label={`Refetch weather for ${name}`}
          onClick={() => dispatch({ type: 'REFETCH_START', id })}
          disabled={status === 'loading'}
        >
          Refetch
        </button>
        <button
          type="button"
          aria-label={`Remove ${name} from saved locations`}
          onClick={() => dispatch({ type: 'REMOVE_LOCATION', id })}
        >
          Remove
        </button>
      </WeatherCard>
    </li>
  );
}
