import { CharactersList } from './CharactersList';
import { Pagination } from './Pagination';
import { SearchBar } from './SearchBar';

export function CatalogPage() {
  return (
    <>
      <SearchBar />
      <CharactersList />
      <Pagination />
    </>
  );
}
