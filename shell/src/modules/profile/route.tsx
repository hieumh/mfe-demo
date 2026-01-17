import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const ProfilePage = lazy(() => import('./pages/Profile.component'));

export const profileRoutes: RouteObject[] = [
  {
    path: '/profile/*',
    element: <ProfilePage />,
  },
];
