import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { Details } from '../Details';
import type { Character, DetailsResult } from '../types';

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://example.com/rick.png',
  gender: 'Male',
  location: { name: 'Earth' },
};

function renderDetails(result: DetailsResult, path = '/details/1?page=2') {
  const router = createMemoryRouter(
    [
      {
        path: '/details/:id',
        loader: () => ({ result: Promise.resolve(result) }),
        element: <Details />,
      },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
}

describe('Details', () => {
  it('shows the character', async () => {
    renderDetails({ character });
    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Earth')).toBeInTheDocument();
  });

  it('shows a message when the character is not found', async () => {
    renderDetails({ character: null });
    expect(await screen.findByText('Character not found')).toBeInTheDocument();
  });

  it('shows the error message', async () => {
    renderDetails({ character: null, error: 'Failed to fetch character' });
    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch character');
  });

  it('keeps the search params in the close link', async () => {
    renderDetails({ character });
    expect(await screen.findByRole('link', { name: 'Close' })).toHaveAttribute('href', '/?page=2');
  });
});
