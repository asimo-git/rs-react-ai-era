import { Form, useLoaderData, useSearchParams } from 'react-router';
import { useCatalogLoading } from '../../hooks/useCatalogLoading';
import type { CharactersResult } from './catalogApi';
import { parsePage, parseSearch } from '../../utils/helpers';

export function SearchBar() {
  const [searchParams] = useSearchParams();
  const search = parseSearch(searchParams);
  const currentPage = parsePage(searchParams);
  const { error } = useLoaderData<CharactersResult>();
  const isLoading = useCatalogLoading();

  return (
    <Form
      className="flex-container"
      onSubmit={(event) => {
        const value = new FormData(event.currentTarget).get('search')?.toString().trim() ?? '';

        if (value === search && currentPage === 1 && !error) {
          event.preventDefault();
        }
      }}
    >
      <input
        placeholder="Enter character name"
        name="search"
        defaultValue={search}
        key={search}
        aria-label="Character name"
      />
      <input type="hidden" name="page" value="1" />
      <button type="submit" disabled={isLoading}>
        Search
      </button>
    </Form>
  );
}
