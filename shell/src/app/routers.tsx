import { createBrowserRouter, Navigate } from 'react-router-dom';
import { homeRoutes } from '../modules/home/route';
import { authRoutes } from '../modules/auth/route';
import { dashboardRoutes } from '../modules/dashboard/route';
import { profileRoutes } from '../modules/profile/route';

export const router = createBrowserRouter([
  ...homeRoutes,
  ...authRoutes,
  ...dashboardRoutes,
  ...profileRoutes,
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
