import {
  STATUSES,
  UNITS,
  type SavedLocation,
  type Status,
  type Units,
  type WeatherData,
} from '../types';

export type SavedLocationsAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; id: string }
  | { type: 'REFETCH_START'; id: string }
  | { type: 'REFETCH_SUCCESS'; id: string; weather: WeatherData }
  | { type: 'REFETCH_ERROR'; id: string; error: string };

//  validation
const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isWeatherData(value: unknown): value is WeatherData {
  if (!isRecord(value)) return false;

  return (
    isFiniteNumber(value.temp) &&
    typeof value.tempUnits === 'string' &&
    isFiniteNumber(value.code) &&
    typeof value.fetchedAt === 'string'
  );
}

export function isSavedLocationsArray(array: unknown): array is SavedLocation[] {
  const isSavedLocation = (value: unknown): value is SavedLocation => {
    if (!isRecord(value)) return false;

    return (
      typeof value.id === 'string' &&
      value.id.length > 0 &&
      typeof value.name === 'string' &&
      isFiniteNumber(value.latitude) &&
      isFiniteNumber(value.longitude) &&
      typeof value.units === 'string' &&
      UNITS.includes(value.units as Units) &&
      typeof value.status === 'string' &&
      STATUSES.includes(value.status as Status) &&
      (value.weather === undefined || isWeatherData(value.weather)) &&
      (value.error === undefined || typeof value.error === 'string')
    );
  };

  return Array.isArray(array) && array.every((item) => isSavedLocation(item));
}

/** Resets any transient loading state restored from persistence back to idle. */
export function normalizeSavedLocations(locations: SavedLocation[]): SavedLocation[] {
  if (!locations.some((location) => location.status === 'loading')) {
    return locations;
  }

  return locations.map((location) =>
    location.status === 'loading' ? { ...clearError(location), status: 'idle' } : location,
  );
}

function clearError(location: SavedLocation): SavedLocation {
  if (location.error === undefined) {
    return location;
  }

  const next = { ...location };
  delete next.error;
  return next;
}

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION': {
      const nextLocation: SavedLocation = {
        ...action.payload,
        status: 'success',
      };
      const exists = state.some((location) => location.id === action.payload.id);

      if (exists) {
        return state.map((location) =>
          location.id === action.payload.id ? nextLocation : location,
        );
      }

      return [...state, nextLocation];
    }
    case 'REMOVE_LOCATION':
      return state.filter((location) => location.id !== action.id);
    case 'REFETCH_START':
      return state.map((location) =>
        location.id === action.id ? { ...clearError(location), status: 'loading' } : location,
      );
    case 'REFETCH_SUCCESS':
      return state.map((location) =>
        location.id === action.id
          ? { ...clearError(location), weather: action.weather, status: 'success' }
          : location,
      );
    case 'REFETCH_ERROR':
      return state.map((location) =>
        location.id === action.id
          ? { ...location, status: 'error', error: action.error }
          : location,
      );
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}
