import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, Link } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { CharactersList } from '../CharactersList';
import type { Character, CharactersResult } from '../types';

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://example.com/rick.png',
  gender: 'Male',
  location: { name: 'Earth' },
};

const noop = () => {};

function renderList(data: Partial<CharactersResult> = {}, hold = false) {
  const startPath = '/?page=2';
  let release: () => void = noop;
  const gate = hold
    ? new Promise<void>((resolve) => {
        release = resolve;
      })
    : Promise.resolve();

  const router = createMemoryRouter(
    [
      {
        path: '*',
        loader: async ({ request }) => {
          const { pathname, search } = new URL(request.url);
          if (pathname + search !== startPath) await gate;
          return { page: 2, search: '', items: [], totalPages: 5, ...data };
        },
        HydrateFallback: () => null,
        element: (
          <>
            <Link to="/?page=3">Go to page 3</Link>
            <Link to="/details/1?page=2">Open details</Link>
            <CharactersList />
          </>
        ),
      },
    ],
    { initialEntries: [startPath] },
  );
  render(<RouterProvider router={router} />);
  return { router, release };
}

describe('CharactersList', () => {
  it('renders a link to the details for each character and keeps the search params', async () => {
    renderList({ items: [character] });
    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toHaveAttribute(
      'href',
      '/details/1?page=2',
    );
  });

  it('shows a message when there are no characters', async () => {
    renderList({ items: [] });
    expect(await screen.findByText('Characters not found')).toBeInTheDocument();
  });

  it('shows the error message', async () => {
    renderList({ error: 'Failed to fetch characters' });
    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch characters');
  });

  it('shows the loader while another page is loading and hides it afterwards', async () => {
    const user = userEvent.setup();
    const { release } = renderList({}, true);

    await user.click(await screen.findByRole('link', { name: 'Go to page 3' }));
    expect(await screen.findByLabelText('Loading characters')).toBeInTheDocument();

    release();
    await waitFor(() => {
      expect(screen.queryByLabelText('Loading characters')).not.toBeInTheDocument();
    });
  });

  it('does not show the loader when only the path changes and the search stays the same', async () => {
    const user = userEvent.setup();
    const { router, release } = renderList({}, true);

    await user.click(await screen.findByRole('link', { name: 'Open details' }));
    await waitFor(() => {
      expect(router.state.navigation.state).toBe('loading');
    });
    expect(screen.queryByLabelText('Loading characters')).not.toBeInTheDocument();

    release();
    await waitFor(() => {
      expect(router.state.navigation.state).toBe('idle');
    });
  });
});
