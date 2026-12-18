import type { LoaderFunctionArgs } from 'react-router';
import { catalogLoader, detailLoader } from '../catalogApi';
import type { Character } from '../types';

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://example.com/rick.png',
  gender: 'Male',
  location: { name: 'Earth' },
};

const listBody = {
  info: { count: 1, pages: 3, next: null, prev: null },
  results: [character],
};

const fetchMock = vi.fn<typeof fetch>();

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status });

const args = (path: string) =>
  ({
    request: new Request(`http://localhost${path}`),
    params: { id: path.split('/').pop() },
    context: {},
  }) as unknown as LoaderFunctionArgs;

async function redirectLocation(promise: Promise<unknown>) {
  const response = (await promise.catch((error: unknown) => error)) as Response;
  return response.headers.get('Location');
}

beforeEach(() => {
  fetchMock.mockImplementation(() => Promise.resolve(jsonResponse(listBody)));
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

describe('catalogLoader', () => {
  it('returns the characters and passes the search term to the API', async () => {
    const data = await catalogLoader(args('/?page=1&search=rick'));

    expect(data).toEqual({ page: 1, search: 'rick', items: [character], totalPages: 3 });
    expect(String(fetchMock.mock.calls[0][0])).toContain('name=rick');
  });

  it('redirects to ?page=1 when the page param is missing', async () => {
    expect(await redirectLocation(catalogLoader(args('/')))).toBe('/?page=1');
  });

  it.each(['abc', '0'])('redirects ?page=%s to ?page=1', async (page) => {
    expect(await redirectLocation(catalogLoader(args(`/?page=${page}`)))).toBe('/?page=1');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('redirects to the last page when the requested page is empty', async () => {
    fetchMock.mockImplementation((input) =>
      Promise.resolve(
        String(input).includes('page=5') ? jsonResponse({}, 404) : jsonResponse(listBody),
      ),
    );

    expect(await redirectLocation(catalogLoader(args('/?page=5')))).toBe('/?page=3');
  });

  it('returns an empty list without an error when nothing is found', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse({}, 404)));

    const data = await catalogLoader(args('/?page=1&search=zzz'));

    expect(data).toEqual({ page: 1, search: 'zzz', items: [], totalPages: 0 });
  });

  it('returns an error message when the API fails', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse({}, 500)));

    const data = await catalogLoader(args('/?page=1'));

    expect(data).toMatchObject({ items: [], totalPages: 0, error: 'Failed to fetch characters' });
  });

  it('returns an error message when the API response has an unexpected shape', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse({ foo: 'bar' })));
    const data = await catalogLoader(args('/?page=1'));
    expect(data).toMatchObject({ items: [], totalPages: 0, error: 'Unexpected API response' });
  });
});

describe('detailLoader', () => {
  it('returns the character by id', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse(character)));

    const { result } = detailLoader(args('/details/1'));

    expect(await result).toEqual({ character });
    expect(String(fetchMock.mock.calls[0][0])).toMatch(/\/character\/1$/u);
  });

  it('returns null for an invalid id without calling the API', async () => {
    const { result } = detailLoader(args('/details/abc'));

    expect(await result).toEqual({ character: null });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns null without an error when the character is not found', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse({}, 404)));

    const { result } = detailLoader(args('/details/999'));

    expect(await result).toEqual({ character: null });
  });

  it('returns an error message when the API fails', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse({}, 500)));

    const { result } = detailLoader(args('/details/1'));

    expect(await result).toEqual({ character: null, error: 'Failed to fetch character' });
  });

  it('returns an error message when the API response has an unexpected shape', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(jsonResponse({ foo: 'bar' })));

    const { result } = detailLoader(args('/details/1'));

    expect(await result).toEqual({ character: null, error: 'Unexpected API response' });
  });
});
