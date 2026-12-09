import { type Dispatch, type SetStateAction, useEffect, useState } from 'react';

interface UseLocalStorageOptions<T> {
  validate: (value: unknown) => value is T;
  normalize: (value: T) => T;
}

function readStorageValue<T>(key: string, fallback: T, options: UseLocalStorageOptions<T>): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!options.validate(parsed)) {
      return fallback;
    }

    return options.normalize(parsed);
  } catch {
    return fallback;
  }
}

/** Persists a stateful value in localStorage and syncs updates under the given key. */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: UseLocalStorageOptions<T>,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readStorageValue(key, initialValue, options));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore
    }
  }, [key, value]);

  return [value, setValue];
}
