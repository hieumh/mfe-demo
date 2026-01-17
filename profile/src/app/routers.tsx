import { Routes, Route } from 'react-router-dom';
import ProfilePage from '../modules/profile/pages';
import AnalyticsPage from '../modules/analytics/pages/AnalyticsPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ProfilePage />} />
      <Route path="/analytics" element={<AnalyticsPage />} />
    </Routes>
  );
};

export default AppRoutes;
