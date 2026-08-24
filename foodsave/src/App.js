import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './routes/ProtectedRoute';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public & Auth Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Confirmation from './pages/Confirmation';
import NotFound from './pages/NotFound';

// Feature Showcase Pages
import DonateFeature from './pages/features/DonateFeature';
import { RequestFeature, ImpactFeature, PlanetFeature } from './pages/features/FeaturePages';

// Donor Portal Pages
import DonorDashboard from './pages/DonorDashboard';
import DonateFood from './pages/DonateFood';
import DonorHistory from './pages/donor/DonorHistory';
import DonorAnalytics from './pages/donor/DonorAnalytics';

// Recipient Portal Pages
import RecipientDashboard from './pages/RecipientDashboard';
import RequestFood from './pages/RequestFood';
import RecipientRequests from './pages/recipient/RecipientRequests';
import RecipientHistory from './pages/recipient/RecipientHistory';

// Admin Portal Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminDonations from './pages/admin/AdminDonations';
import AdminReports from './pages/admin/AdminReports';
import AdminActivityLogs from './pages/admin/AdminActivityLogs';

// Analyst Portal Pages
import AnalystDashboard from './pages/AnalystDashboard';
import AnalystAnalytics from './pages/analyst/AnalystAnalytics';
import AnalystReports from './pages/analyst/AnalystReports';

// Settings (Universal)
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/features/donate" element={<DonateFeature />} />
            <Route path="/features/request" element={<RequestFeature />} />
            <Route path="/features/impact" element={<ImpactFeature />} />
            <Route path="/features/planet" element={<PlanetFeature />} />

            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            {/* Donor Portal */}
            <Route
              element={
                <ProtectedRoute allowedRoles={['donor']}>
                  <DashboardLayout userRole="donor" />
                </ProtectedRoute>
              }
            >
              <Route path="/donor" element={<Navigate to="/donor/dashboard" replace />} />
              <Route path="/donor/dashboard" element={<DonorDashboard />} />
              <Route path="/donor/donate" element={<DonateFood />} />
              <Route path="/donor/history" element={<DonorHistory />} />
              <Route path="/donor/analytics" element={<DonorAnalytics />} />
              <Route path="/donor/settings" element={<Settings />} />
            </Route>

            {/* Recipient Portal */}
            <Route
              element={
                <ProtectedRoute allowedRoles={['recipient']}>
                  <DashboardLayout userRole="recipient" />
                </ProtectedRoute>
              }
            >
              <Route path="/recipient" element={<Navigate to="/recipient/dashboard" replace />} />
              <Route path="/recipient/dashboard" element={<RecipientDashboard />} />
              <Route path="/recipient/requests" element={<RequestFood />} />
              <Route path="/recipient/active-requests" element={<RecipientRequests />} />
              <Route path="/recipient/history" element={<RecipientHistory />} />
              <Route path="/recipient/settings" element={<Settings />} />
            </Route>

            {/* Admin Portal */}
            <Route
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <DashboardLayout userRole="admin" />
                </ProtectedRoute>
              }
            >
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/donations" element={<AdminDonations />} />
              <Route path="/admin/reports" element={<AdminReports />} />
              <Route path="/admin/logs" element={<AdminActivityLogs />} />
              <Route path="/admin/settings" element={<Settings />} />
            </Route>

            {/* Analyst Portal */}
            <Route
              element={
                <ProtectedRoute allowedRoles={['analyst']}>
                  <DashboardLayout userRole="analyst" />
                </ProtectedRoute>
              }
            >
              <Route path="/analyst" element={<Navigate to="/analyst/dashboard" replace />} />
              <Route path="/analyst/dashboard" element={<AnalystDashboard />} />
              <Route path="/analyst/analytics" element={<AnalystAnalytics />} />
              <Route path="/analyst/reports" element={<AnalystReports />} />
              <Route path="/analyst/settings" element={<Settings />} />
            </Route>

            {/* Error Handlers */}
            <Route path="/unauthorized" element={<NotFound message="You are not authorized to view this portal area." />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
