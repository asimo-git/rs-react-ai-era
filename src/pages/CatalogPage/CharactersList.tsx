import { Link, useLoaderData, useLocation } from 'react-router';
import { useCatalogLoading } from '../../hooks/useCatalogLoading';
import { SafeImage } from '../../components/SafeImage';
import type { CharactersResult } from './types';

export function CharactersList() {
  const { items, error } = useLoaderData<CharactersResult>();
  const isLoading = useCatalogLoading();
  const location = useLocation();

  return (
    <section className={isLoading ? 'list loading' : 'list'} aria-busy={isLoading}>
      {isLoading && <output className="loader" aria-label="Loading characters"></output>}
      {error ? (
        <div role="alert">{error}</div>
      ) : items.length === 0 ? (
        <output>Characters not found</output>
      ) : (
        <ul className="cards-container">
          {items.map((item) => (
            <li key={item.id} className="card">
              <Link to={{ pathname: `/details/${item.id}`, search: location.search }}>
                <SafeImage src={item.image} alt="" />
                <p>{item.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
