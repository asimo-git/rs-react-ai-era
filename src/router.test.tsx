import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { routes } from './router';
import { catalogLoader, detailLoader } from './pages/CatalogPage/catalogApi';

vi.mock('./Layout', async () => {
  const { Outlet } = await import('react-router');
  return {
    Layout: () => (
      <>
        <div>Layout</div>
        <Outlet />
      </>
    ),
  };
});
vi.mock('./pages/CatalogPage/CatalogPage', async () => {
  const { Outlet } = await import('react-router');
  return {
    CatalogPage: () => (
      <>
        <div>Catalog page</div>
        <Outlet />
      </>
    ),
  };
});
vi.mock('./pages/CatalogPage/Details', () => ({
  Details: () => <div>Details page</div>,
}));
vi.mock('./pages/CatalogPage/CatalogHydrateFallback', () => ({
  CatalogHydrateFallback: () => <div>Loading</div>,
}));
vi.mock('./pages/AboutPage/AboutPage', () => ({
  AboutPage: () => <div>About page</div>,
}));
vi.mock('./pages/NotFoundPage/NotFoundPage', () => ({
  NotFoundPage: () => <div>Not found page</div>,
}));
vi.mock('./pages/ErrorPage/ErrorPage', () => ({
  ErrorPage: () => <div>Error page</div>,
}));
vi.mock('./pages/CatalogPage/catalogApi', () => ({
  catalogLoader: vi.fn(() => null),
  detailLoader: vi.fn(() => null),
}));

const renderAt = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);

let consoleError: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  consoleError.mockRestore();
  vi.clearAllMocks();
});

describe('routes', () => {
  it.each([
    ['/', 'Catalog page'],
    ['/details/1', 'Details page'],
    ['/about', 'About page'],
    ['/unknown', 'Not found page'],
  ])('renders the right page for %s', async (path, text) => {
    renderAt(path);
    expect(await screen.findByText(text)).toBeInTheDocument();
    expect(screen.getByText('Layout')).toBeInTheDocument();
  });

  it('nests details inside the catalog page', async () => {
    renderAt('/details/1');
    expect(await screen.findByText('Details page')).toBeInTheDocument();
    expect(screen.getByText('Catalog page')).toBeInTheDocument();
  });
});

describe('loaders', () => {
  it('calls catalogLoader on / and not detailLoader', async () => {
    renderAt('/');
    await screen.findByText('Catalog page');
    expect(catalogLoader).toHaveBeenCalledOnce();
    expect(detailLoader).not.toHaveBeenCalled();
  });

  it('calls detailLoader with the id param on /details/:id', async () => {
    renderAt('/details/7');
    await screen.findByText('Details page');
    expect(detailLoader).toHaveBeenCalledWith(expect.objectContaining({ params: { id: '7' } }));
  });

  it('shows the hydrate fallback while catalogLoader is pending', async () => {
    vi.mocked(catalogLoader).mockImplementationOnce(() => new Promise(() => {}));
    renderAt('/');
    expect(await screen.findByText('Loading')).toBeInTheDocument();
    expect(screen.queryByText('Catalog page')).not.toBeInTheDocument();
  });
});

describe('error boundaries', () => {
  it('replaces the catalog with the error page when catalogLoader throws', async () => {
    vi.mocked(catalogLoader).mockImplementationOnce(() => {
      throw new Error('boom');
    });
    renderAt('/');
    expect(await screen.findByText('Error page')).toBeInTheDocument();
    expect(screen.queryByText('Catalog page')).not.toBeInTheDocument();
  });

  it('keeps the catalog visible when detailLoader throws', async () => {
    vi.mocked(detailLoader).mockImplementationOnce(() => {
      throw new Error('boom');
    });
    renderAt('/details/1');
    expect(await screen.findByText('Error page')).toBeInTheDocument();
    expect(screen.getByText('Catalog page')).toBeInTheDocument();
    expect(screen.queryByText('Details page')).not.toBeInTheDocument();
  });
});
