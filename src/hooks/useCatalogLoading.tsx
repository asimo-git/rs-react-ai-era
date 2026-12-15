import { useLocation, useNavigation } from 'react-router';

export function useCatalogLoading() {
  const navigation = useNavigation();
  const location = useLocation();
  const isLoading =
    navigation.state === 'loading' && navigation.location.search !== location.search;

  return isLoading;
}
