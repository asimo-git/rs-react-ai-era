import { act, render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { useCatalogLoading } from './useCatalogLoading';

function Probe() {
  return <output>{String(useCatalogLoading())}</output>;
}

async function renderProbe() {
  const router = createMemoryRouter(
    [
      {
        path: '*',
        loader: ({ request }) =>
          new URL(request.url).pathname === '/pending' ? new Promise(() => {}) : null,
        HydrateFallback: () => null,
        element: <Probe />,
      },
    ],
    { initialEntries: ['/?page=1'] },
  );
  render(<RouterProvider router={router} />);
  await screen.findByText('false');
  return router;
}

describe('useCatalogLoading', () => {
  it('is false when nothing is loading', async () => {
    await renderProbe();
    expect(screen.getByText('false')).toBeInTheDocument();
  });

  it('is true while loading a different search', async () => {
    const router = await renderProbe();

    act(() => {
      void router.navigate('/pending?page=2');
    });

    expect(await screen.findByText('true')).toBeInTheDocument();
  });

  it('is false while loading with the same search', async () => {
    const router = await renderProbe();

    act(() => {
      void router.navigate('/pending?page=1');
    });

    expect(router.state.navigation.state).toBe('loading');
    expect(screen.getByText('false')).toBeInTheDocument();
  });
});
