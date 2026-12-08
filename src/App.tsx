import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import type { WeatherParams } from './types';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

export function App() {
  const [weatherParams, setWeatherParams] = useState<WeatherParams | null>(null);

  console.log('Weather params:', weatherParams);

  return (
    <div className="app-container">
      <header>
        <h1>Weather Dashboard</h1>
        <SearchBar onSearch={setWeatherParams} />
      </header>
      <main></main>
    </div>
  );
}
