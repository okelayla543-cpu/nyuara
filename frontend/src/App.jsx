import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import ReportForm from './pages/ReportForm.jsx';
import ReportList from './pages/ReportList.jsx';
import ReportDetail from './pages/ReportDetail.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminReportDetail from './pages/admin/AdminReportDetail.jsx';

export default function App() {
  const isAdmin = useLocation().pathname.startsWith('/admin');
  return (
    <>
      {!isAdmin && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lapor" element={<ReportForm />} />
          <Route path="/aspirasi" element={<ReportList />} />
          <Route path="/aspirasi/:id" element={<ReportDetail />} />
          <Route path="/status/:code" element={<ReportDetail byCode />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/pengaduan/:id" element={<ProtectedRoute><AdminReportDetail /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
    </>
  );
}
