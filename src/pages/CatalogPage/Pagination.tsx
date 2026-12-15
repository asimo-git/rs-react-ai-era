import { Link, useLoaderData, useLocation } from 'react-router';
import type { CharactersResult } from './catalogApi';
import { getPageItems } from '../../utils/helpers';

export function Pagination() {
  const { page, totalPages, error } = useLoaderData<CharactersResult>();
  const { search } = useLocation();

  if (error || totalPages <= 1) return null;

  const getTo = (target: number) => {
    const params = new URLSearchParams(search);
    params.set('page', String(target));
    return { pathname: '/', search: `?${params.toString()}` };
  };

  return (
    <nav className="flex-container pagination" aria-label="Pagination">
      <Link
        to={getTo(Math.max(1, page - 1))}
        aria-label="Previous page"
        aria-disabled={page === 1}
        onClick={(event) => {
          if (page === 1) event.preventDefault();
        }}
      >
        ‹
      </Link>

      <PageNumbers page={page} totalPages={totalPages} getTo={getTo} />

      <Link
        to={getTo(Math.min(totalPages, page + 1))}
        aria-label="Next page"
        aria-disabled={page === totalPages}
        onClick={(event) => {
          if (page === totalPages) event.preventDefault();
        }}
      >
        ›
      </Link>
    </nav>
  );
}

interface PageNumbersProps {
  page: number;
  totalPages: number;
  getTo: (page: number) => { pathname: string; search: string };
}

function PageNumbers({ page, totalPages, getTo }: PageNumbersProps) {
  return (
    <>
      {getPageItems(page, totalPages).map((item, index) =>
        item === 'gap' ? (
          <span key={`gap-${index}`} aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={item}
            to={getTo(item)}
            className={item === page ? 'active' : undefined}
            aria-label={`Page ${item}`}
            aria-current={item === page ? 'page' : undefined}
          >
            {item}
          </Link>
        ),
      )}
    </>
  );
}
