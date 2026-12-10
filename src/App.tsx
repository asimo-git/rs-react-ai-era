import { useCallback, useState } from 'react';
import { SearchBar } from './components/SearchBar';
import type { SavedLocation, WeatherParams } from './types';
import { WeatherCard } from './components/WeatherCard';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  isSavedLocationsArray,
  normalizeSavedLocations,
  savedLocationsReducer,
  type SavedLocationsAction,
} from './utils/savedLocationsReducer';
import { useCurrentWeather } from './hooks/useCurrentWeather';
import { SavedLocations } from './components/SavedLocations';
import { SAVED_LOCATIONS_KEY } from './utils/constants';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorTestButton } from './components/ErrorTestButton';

export function App() {
  const [weatherParams, setWeatherParams] = useState<WeatherParams | null>(null);
  const currentWeather = useCurrentWeather(weatherParams);

  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    SAVED_LOCATIONS_KEY,
    [],
    {
      validate: isSavedLocationsArray,
      normalize: normalizeSavedLocations,
    },
  );

  const dispatch = useCallback(
    (action: SavedLocationsAction) => {
      setSavedLocations((prev) => savedLocationsReducer(prev, action));
    },
    [setSavedLocations],
  );

  const handleSaveCurrent = () => {
    if (currentWeather.status !== 'success') return;
    dispatch({
      type: 'ADD_LOCATION',
      payload: currentWeather,
    });
  };

  return (
    <div className="app-container flex-column">
      <header>
        <h1>Weather Dashboard</h1>
        <SearchBar onSearch={setWeatherParams} isLoading={currentWeather.status === 'loading'} />
      </header>
      <ErrorBoundary fallback={<p role="alert">Something went wrong. Try reloading the page.</p>}>
        <main>
          <WeatherCard data={currentWeather}>
            {currentWeather.status === 'success' && (
              <button type="button" onClick={handleSaveCurrent}>
                Save location
              </button>
            )}
          </WeatherCard>
          <SavedLocations locations={savedLocations} dispatch={dispatch} />
          <ErrorTestButton />
        </main>
      </ErrorBoundary>
    </div>
  );
}
