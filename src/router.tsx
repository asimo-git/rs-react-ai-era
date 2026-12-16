import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { Details } from './pages/CatalogPage/Details';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { catalogLoader, detailLoader } from './pages/CatalogPage/catalogApi';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <CatalogPage />,
        children: [{ path: 'details/:id', element: <Details />, loader: detailLoader }],
        loader: catalogLoader,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
