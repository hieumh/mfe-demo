import { Routes, Route } from 'react-router-dom';
import ProfilePage from './modules/profile/pages';
import AnalyticsPage from './modules/analytics/pages/AnalyticsPage';

const App = () => {
  return (
      <Routes>
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/analytics" element={<AnalyticsPage />} />
      </Routes>
  );
};

export default App;
