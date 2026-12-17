import type { Character, CharactersResponse } from '../pages/CatalogPage/types';

export function isCharactersResponse(value: unknown): value is CharactersResponse {
  if (typeof value !== 'object' || value === null) return false;
  const { info, results } = value as { info?: unknown; results?: unknown };
  return (
    typeof info === 'object' &&
    info !== null &&
    typeof (info as { pages?: unknown }).pages === 'number' &&
    Array.isArray(results) &&
    results.every(
      (item) =>
        typeof item.id === 'number' &&
        typeof item.name === 'string' &&
        typeof item.image === 'string',
    )
  );
}

export function isCharacter(value: unknown): value is Character {
  if (typeof value !== 'object' || value === null) return false;
  const c = value as Record<string, unknown>;

  if (typeof c.location !== 'object' || c.location === null) return false;
  if (!('name' in c.location)) return false;

  return (
    typeof c.id === 'number' &&
    typeof c.name === 'string' &&
    typeof c.status === 'string' &&
    typeof c.species === 'string' &&
    typeof c.image === 'string' &&
    typeof c.gender === 'string' &&
    typeof c.location.name === 'string'
  );
}
