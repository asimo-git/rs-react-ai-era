import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { Pagination } from '../Pagination';

async function renderPagination(page: number, totalPages = 5) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        loader: () => ({ page, totalPages, search: '', items: [] }),
        element: (
          <>
            <div>ready</div>
            <Pagination />
          </>
        ),
      },
    ],
    { initialEntries: [`/?page=${page}`] },
  );
  render(<RouterProvider router={router} />);
  await screen.findByText('ready');
  return router;
}

describe('Pagination', () => {
  it('renders nothing when there is only one page', async () => {
    await renderPagination(1, 1);
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  it('marks the current page', async () => {
    await renderPagination(2);
    expect(screen.getByRole('link', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
  });

  it('navigates to the clicked page', async () => {
    const router = await renderPagination(2);
    await userEvent.click(screen.getByRole('link', { name: 'Page 3' }));
    expect(router.state.location.search).toBe('?page=3');
  });

  it('does not navigate from the first page with the Previous arrow', async () => {
    const router = await renderPagination(1);
    await userEvent.click(screen.getByRole('link', { name: 'Previous page' }));
    expect(router.state.location.search).toBe('?page=1');
  });
});
