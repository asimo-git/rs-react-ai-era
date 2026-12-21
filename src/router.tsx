import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { Details } from './pages/CatalogPage/Details';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { catalogLoader, detailLoader } from './pages/CatalogPage/catalogApi';
import { ErrorPage } from './pages/ErrorPage/ErrorPage';
import { CatalogHydrateFallback } from './pages/CatalogPage/CatalogHydrateFallback';

export const routes = [
  {
    element: <Layout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          {
            path: '/',
            element: <CatalogPage />,
            HydrateFallback: CatalogHydrateFallback,
            loader: catalogLoader,
            children: [
              {
                path: 'details/:id',
                element: <Details />,
                loader: detailLoader,
                errorElement: <ErrorPage />,
              },
            ],
          },
          { path: 'about', element: <AboutPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
