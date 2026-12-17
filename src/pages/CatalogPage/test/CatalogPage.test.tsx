import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { CatalogPage } from '../CatalogPage';

vi.mock('../SearchBar', () => ({ SearchBar: () => <div>Search bar</div> }));
vi.mock('../CharactersList', () => ({ CharactersList: () => <div>Characters list</div> }));
vi.mock('../Pagination', () => ({ Pagination: () => <div>Pagination</div> }));

function renderAt(path: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <CatalogPage />,
        children: [{ path: 'details/:id', element: <div>Details</div> }],
      },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
}

describe('CatalogPage', () => {
  it('renders the search bar, the list and the pagination', () => {
    renderAt('/');
    expect(screen.getByText('Search bar')).toBeInTheDocument();
    expect(screen.getByText('Characters list')).toBeInTheDocument();
    expect(screen.getByText('Pagination')).toBeInTheDocument();
    expect(screen.queryByText('Details')).not.toBeInTheDocument();
  });

  it('renders the nested route next to the list', () => {
    renderAt('/details/1');
    expect(screen.getByText('Details')).toBeInTheDocument();
    expect(screen.getByText('Characters list')).toBeInTheDocument();
  });
});
