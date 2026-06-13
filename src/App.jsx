import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import TreatmentsPage from './pages/TreatmentsPage.jsx';
import TreatmentDetailPage from './pages/TreatmentDetailPage.jsx';
import MyBookingsPage from './pages/MyBookingsPage.jsx';
import LocationPage from './pages/Location.jsx';
import Layout from './components/Layout.jsx';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/treatments" element={<TreatmentsPage />} />
        <Route path="/treatments/:id" element={<TreatmentDetailPage />} />
        <Route path="/bookings" element={<MyBookingsPage />} />
        <Route path="/location" element={<LocationPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
