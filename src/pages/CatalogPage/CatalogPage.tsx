import { Outlet } from 'react-router';
import { CharactersList } from './CharactersList';
import { Pagination } from './Pagination';
import { SearchBar } from './SearchBar';

export function CatalogPage() {
  return (
    <>
      <SearchBar />
      <div className="catalog">
        <div className="list-container">
          <CharactersList />
          <Pagination />
        </div>
        <Outlet />
      </div>
    </>
  );
}
