import { redirect, type LoaderFunctionArgs } from 'react-router';
import { parsePage, parseSearch } from '../../utils/helpers';
import type { CharactersResponse, CharactersResult, DetailsResult } from './types';
import { isCharacter, isCharactersResponse } from '../../utils/validators';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function catalogLoader({ request }: LoaderFunctionArgs): Promise<CharactersResult> {
  const url = new URL(request.url);
  const rawPage = url.searchParams.get('page');
  const page = parsePage(url.searchParams);
  const search = parseSearch(url.searchParams);

  if (rawPage !== String(page)) {
    url.searchParams.set('page', String(page));
    throw redirect(`${url.pathname}${url.search}`);
  }

  try {
    const data = await fetchCharacters(search, page, request.signal);

    if (data.results.length === 0 && page > 1) {
      const firstPage = await fetchCharacters(search, 1, request.signal);
      if (firstPage.info.pages > 0) {
        url.searchParams.set('page', String(firstPage.info.pages));
        throw redirect(`${url.pathname}${url.search}`);
      }
    }

    return { page, search, items: data.results, totalPages: data.info.pages };
  } catch (error: unknown) {
    if (error instanceof Response) throw error;

    return {
      page,
      search,
      items: [],
      totalPages: 0,
      error: error instanceof Error ? error.message : 'Failed to load data',
    };
  }
}

async function fetchCharacters(
  search: string,
  page: number,
  signal: AbortSignal,
): Promise<CharactersResponse> {
  const url = new URL(BASE_URL);
  url.searchParams.set('page', String(page));
  if (search) url.searchParams.set('name', search);
  const response = await fetch(url, { signal });

  if (response.status === 404) {
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
  }
  if (!response.ok) throw new Error('Failed to fetch characters');

  const data: unknown = await response.json();
  if (!isCharactersResponse(data)) throw new Error('Unexpected API response');
  return data;
}

export function detailLoader({ params, request }: LoaderFunctionArgs) {
  return { result: fetchCharacter(params.id, request.signal) };
}

async function fetchCharacter(id: string | undefined, signal: AbortSignal): Promise<DetailsResult> {
  if (!id || !/^\d+$/u.test(id)) return { character: null };

  try {
    const response = await fetch(`${BASE_URL}/${id}`, { signal });

    if (response.status === 404) return { character: null };
    if (!response.ok) throw new Error('Failed to fetch character');

    const data: unknown = await response.json();
    if (!isCharacter(data)) throw new Error('Unexpected API response');

    return { character: data };
  } catch (error: unknown) {
    return {
      character: null,
      error: error instanceof Error ? error.message : 'Failed to load character',
    };
  }
}
