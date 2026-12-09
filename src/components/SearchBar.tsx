import { useState } from 'react';
import type { Units, WeatherParams } from '../types';

export function SearchBar({
  onSearch,
  isLoading,
}: {
  onSearch: (params: WeatherParams) => void;
  isLoading: boolean;
}) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  return (
    <form
      className="flex-row"
      aria-label="Weather search"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch({ city: city.trim(), units });
      }}
    >
      <input
        type="text"
        placeholder="Search for a city..."
        value={city}
        aria-label="City"
        onChange={(e) => setCity(e.target.value)}
      />

      <button type="submit" disabled={isLoading || !city.trim()} aria-label="Search for weather">
        🔍
      </button>

      <select
        value={units}
        onChange={(e) => setUnits(e.target.value as Units)}
        aria-label="Temperature units"
      >
        <option value="metric">Metric</option>
        <option value="imperial">Imperial</option>
      </select>
    </form>
  );
}
