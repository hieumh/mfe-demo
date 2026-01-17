import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('./pages/Home.page'));

export const homeRoutes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
];
