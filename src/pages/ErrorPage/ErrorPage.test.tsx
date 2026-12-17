import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { ErrorPage } from './ErrorPage';

function renderWithError(loader: () => never) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        loader,
        HydrateFallback: () => null,
        element: <div>page</div>,
        errorElement: <ErrorPage />,
      },
    ],
    { initialEntries: ['/'] },
  );
  render(<RouterProvider router={router} />);
}

describe('ErrorPage', () => {
  it('shows the message of a thrown Error', async () => {
    renderWithError(() => {
      throw new Error('error');
    });
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong');
    expect(screen.getByText('error')).toBeInTheDocument();
  });

  it('has a link to the home page', async () => {
    renderWithError(() => {
      throw new Error('error');
    });
    expect(await screen.findByRole('link', { name: 'Return to the home page' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});
