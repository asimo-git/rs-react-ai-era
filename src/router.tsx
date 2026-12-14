import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { Details } from './pages/CatalogPage/Details';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { AboutPage } from './pages/AboutPage/AboutPage';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <CatalogPage />,
        children: [{ path: 'details/:id', element: <Details /> }],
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
