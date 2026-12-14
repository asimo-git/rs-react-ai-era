import { Form, useLocation, useNavigation, useSearchParams } from 'react-router';

export function SearchBar() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search')?.trim() ?? '';
  const navigation = useNavigation();
  const location = useLocation();
  const isLoading =
    navigation.state === 'loading' && navigation.location.search !== location.search;

  return (
    <Form className="flex-container">
      <input
        placeholder="Enter character name"
        name="search"
        defaultValue={search}
        key={search}
        aria-label="Character name"
      ></input>
      <input type="hidden" name="page" value="1" />
      <button type="submit" disabled={isLoading}>
        Search
      </button>
    </Form>
  );
}
