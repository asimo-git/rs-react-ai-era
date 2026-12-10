// tests/savedLocationsReducer.test.ts
import { describe, expect, it } from 'vitest';
import {
  isSavedLocationsArray,
  normalizeSavedLocations,
  savedLocationsReducer,
} from '../../src/utils/savedLocationsReducer';
import type { SavedLocation, WeatherData } from '../../src/types';

const weather: WeatherData = { temp: 20, tempUnits: '°C', code: 0, fetchedAt: '12:00' };
const newWeather: WeatherData = { temp: 25, tempUnits: '°C', code: 3, fetchedAt: '13:00' };

const makeLocation = (overrides: Partial<SavedLocation> = {}): SavedLocation => ({
  id: 'loc-1',
  name: 'Yerevan',
  latitude: 40.18,
  longitude: 44.51,
  units: 'metric',
  status: 'success',
  weather,
  ...overrides,
});

describe('savedLocationsReducer: ADD_LOCATION', () => {
  it('adds a new location with success status', () => {
    const location = makeLocation({ status: 'idle' });

    const result = savedLocationsReducer([], { type: 'ADD_LOCATION', payload: location });

    expect(result).toEqual([{ ...location, status: 'success' }]);
  });

  it('replaces a location with the same id instead of duplicating it', () => {
    const state = [makeLocation(), makeLocation({ id: 'loc-2', name: 'Gyumri' })];
    const updated = makeLocation({ weather: newWeather });

    const result = savedLocationsReducer(state, { type: 'ADD_LOCATION', payload: updated });

    expect(result).toHaveLength(2);
    expect(result[0].weather).toEqual(newWeather);
    expect(result[1].name).toBe('Gyumri');
  });
});

describe('savedLocationsReducer: REMOVE_LOCATION', () => {
  it('removes only the location with the given id', () => {
    const state = [makeLocation(), makeLocation({ id: 'loc-2' })];

    const result = savedLocationsReducer(state, { type: 'REMOVE_LOCATION', id: 'loc-1' });

    expect(result.map((l) => l.id)).toEqual(['loc-2']);
  });
});

describe('savedLocationsReducer: REFETCH_START', () => {
  it('sets loading status and clears the previous error', () => {
    const state = [makeLocation({ status: 'error', error: 'Failed' })];

    const [result] = savedLocationsReducer(state, { type: 'REFETCH_START', id: 'loc-1' });

    expect(result.status).toBe('loading');
    expect(result).not.toHaveProperty('error');
  });

  it('does not touch other locations', () => {
    const other = makeLocation({ id: 'loc-2' });

    const result = savedLocationsReducer([makeLocation(), other], {
      type: 'REFETCH_START',
      id: 'loc-1',
    });

    expect(result[1]).toEqual(other);
  });
});

describe('savedLocationsReducer: REFETCH_SUCCESS', () => {
  it('stores new weather, sets success status and clears the error', () => {
    const state = [makeLocation({ status: 'loading', error: 'Old error' })];

    const [result] = savedLocationsReducer(state, {
      type: 'REFETCH_SUCCESS',
      id: 'loc-1',
      weather: newWeather,
    });

    expect(result.status).toBe('success');
    expect(result.weather).toEqual(newWeather);
    expect(result).not.toHaveProperty('error');
  });
});

describe('savedLocationsReducer: REFETCH_ERROR', () => {
  it('sets error status and message, keeping the last known weather', () => {
    const state = [makeLocation({ status: 'loading' })];

    const [result] = savedLocationsReducer(state, {
      type: 'REFETCH_ERROR',
      id: 'loc-1',
      error: 'Network failed',
    });

    expect(result.status).toBe('error');
    expect(result.error).toBe('Network failed');
    expect(result.weather).toEqual(weather);
  });
});

describe('isSavedLocationsArray', () => {
  it('accepts a valid array, including an empty one', () => {
    expect(isSavedLocationsArray([])).toBe(true);
    expect(isSavedLocationsArray([makeLocation(), makeLocation({ id: 'loc-2' })])).toBe(true);
  });

  it('accepts a location without weather and error', () => {
    const { weather: _weather, ...withoutWeather } = makeLocation({ status: 'idle' });

    expect(isSavedLocationsArray([withoutWeather])).toBe(true);
  });

  it.each([
    ['null', null],
    ['an object instead of an array', {}],
    ['a string', 'locations'],
  ])('rejects %s', (_name, value) => {
    expect(isSavedLocationsArray(value)).toBe(false);
  });

  it.each([
    ['an empty id', { id: '' }],
    ['a non-finite coordinate', { latitude: Number.NaN }],
    ['unknown units', { units: 'kelvin' }],
    ['unknown status', { status: 'broken' }],
    ['malformed weather', { weather: { temp: 'hot' } }],
    ['a non-string error', { error: 42 }],
  ])('rejects an item with %s', (_name, overrides) => {
    expect(isSavedLocationsArray([{ ...makeLocation(), ...overrides }])).toBe(false);
  });

  it('rejects the array if at least one item is invalid', () => {
    expect(isSavedLocationsArray([makeLocation(), { id: 'broken' }])).toBe(false);
  });
});

describe('normalizeSavedLocations', () => {
  it('resets loading locations to idle and clears their error', () => {
    const [result] = normalizeSavedLocations([makeLocation({ status: 'loading', error: 'Old' })]);

    expect(result.status).toBe('idle');
    expect(result).not.toHaveProperty('error');
  });

  it('keeps locations in other statuses unchanged', () => {
    const locations = [
      makeLocation({ id: 'a', status: 'success' }),
      makeLocation({ id: 'b', status: 'error', error: 'Failed' }),
    ];

    expect(normalizeSavedLocations(locations)).toEqual(locations);
  });
});
