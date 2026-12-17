import type { Page, Route } from '@playwright/test';

const API_URL = /rickandmortyapi\.com\/api\/character/u;
const PAGE_SIZE = 20;
const TOTAL = 60;
const HEADERS = { 'access-control-allow-origin': '*' };
const IMAGE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const NAMES: Record<number, string> = { 1: 'Rick Sanchez', 2: 'Morty Smith' };

const characters = Array.from({ length: TOTAL }, (_, index) => {
  const id = index + 1;
  return {
    id,
    name: NAMES[id] ?? `Character ${id}`,
    status: 'Alive',
    species: 'Human',
    image: IMAGE,
    gender: 'Male',
    location: { name: 'Earth' },
  };
});

function notFound(route: Route) {
  return route.fulfill({ status: 404, headers: HEADERS, json: { error: 'There is nothing here' } });
}

function handleList(route: Route, url: URL) {
  const name = (url.searchParams.get('name') ?? '').toLowerCase();
  const page = Number(url.searchParams.get('page') ?? 1);
  const found = characters.filter((item) => item.name.toLowerCase().includes(name));
  const results = found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (results.length === 0) return notFound(route);

  const info = {
    count: found.length,
    pages: Math.ceil(found.length / PAGE_SIZE),
    next: null,
    prev: null,
  };
  return route.fulfill({ headers: HEADERS, json: { info, results } });
}

function handleDetail(route: Route, url: URL) {
  const id = Number(url.pathname.split('/').pop());
  const character = characters.find((item) => item.id === id);

  if (!character) return notFound(route);

  return route.fulfill({ headers: HEADERS, json: character });
}

export async function mockApi(page: Page) {
  await page.route(API_URL, (route) => {
    const url = new URL(route.request().url());

    return url.pathname === '/api/character' ? handleList(route, url) : handleDetail(route, url);
  });
}
