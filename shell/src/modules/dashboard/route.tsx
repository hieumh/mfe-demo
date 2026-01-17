import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const DashboardPage = lazy(() => import('./pages/Dashboard.component'));

export const dashboardRoutes: RouteObject[] = [
  {
    path: '/dashboard/*',
    element: <DashboardPage />,
  },
];
