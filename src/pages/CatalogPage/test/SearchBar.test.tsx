import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { SearchBar } from '../SearchBar';

const noop = () => {};

async function renderSearchBar(startPath: string, hold = false) {
  let release: () => void = noop;
  const gate = hold
    ? new Promise<void>((resolve) => {
        release = resolve;
      })
    : Promise.resolve();

  const router = createMemoryRouter(
    [
      {
        path: '/',
        loader: async ({ request }) => {
          const { pathname, search } = new URL(request.url);
          if (pathname + search !== startPath) await gate;
          return { page: 1, search: '', items: [], totalPages: 1 };
        },
        HydrateFallback: () => null,
        element: <SearchBar />,
      },
    ],
    { initialEntries: [startPath] },
  );
  render(<RouterProvider router={router} />);
  await screen.findByRole('textbox', { name: 'Character name' });
  return { router, release };
}

describe('SearchBar', () => {
  it('shows the current search term from the URL', async () => {
    await renderSearchBar('/?search=rick&page=1');
    expect(screen.getByRole('textbox', { name: 'Character name' })).toHaveValue('rick');
  });

  it('submits the search and resets the page to 1', async () => {
    const user = userEvent.setup();
    const { router } = await renderSearchBar('/?page=3');

    await user.type(screen.getByRole('textbox', { name: 'Character name' }), 'morty');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await waitFor(() => {
      expect(router.state.location.search).toBe('?search=morty&page=1');
    });
  });

  it('disables the button while the new search is loading', async () => {
    const user = userEvent.setup();
    const { release } = await renderSearchBar('/?page=1', true);
    const button = screen.getByRole('button', { name: 'Search' });

    await user.type(screen.getByRole('textbox', { name: 'Character name' }), 'morty');
    await user.click(button);
    await waitFor(() => {
      expect(button).toBeDisabled();
    });

    release();
    await waitFor(() => {
      expect(button).toBeEnabled();
    });
  });
});
