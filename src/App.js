import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Confirmation from './pages/Confirmation';
import NotFound from './pages/NotFound';

// Feature Pages
import DonateFeature from './pages/features/DonateFeature';
import { RequestFeature, ImpactFeature, PlanetFeature } from './pages/features/FeaturePages';

// Donor Pages
import DonorDashboard from './pages/DonorDashboard';
import DonateFood from './pages/DonateFood';
import DonorHistory from './pages/donor/DonorHistory';
import DonorAnalytics from './pages/donor/DonorAnalytics';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminActivityLogs from './pages/admin/AdminActivityLogs';

// Recipient Pages
import RecipientDashboard from './pages/RecipientDashboard';
import RequestFood from './pages/RequestFood';

// Analyst Pages
import AnalystDashboard from './pages/AnalystDashboard';

// Shared Pages
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/confirmation" element={<Confirmation />} />
          
          {/* Feature Pages */}
          <Route path="/features/donate" element={<DonateFeature />} />
          <Route path="/features/request" element={<RequestFeature />} />
          <Route path="/features/impact" element={<ImpactFeature />} />
          <Route path="/features/planet" element={<PlanetFeature />} />
          
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>

          {/* Donor Routes */}
          <Route element={
            <ProtectedRoute allowedRoles={['donor']}>
              <DashboardLayout userRole="donor" />
            </ProtectedRoute>
          }>
            <Route path="/donor" element={<Navigate to="/donor/dashboard" replace />} />
            <Route path="/donor/dashboard" element={<DonorDashboard />} />
            <Route path="/donor/donate" element={<DonateFood />} />
            <Route path="/donor/history" element={<DonorHistory />} />
            <Route path="/donor/analytics" element={<DonorAnalytics />} />
            <Route path="/donor/settings" element={<Settings />} />
          </Route>

          {/* Admin Routes */}
          <Route element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout userRole="admin" />
            </ProtectedRoute>
          }>
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminDashboard />} />
            <Route path="/admin/donations" element={<AdminDashboard />} />
            <Route path="/admin/reports" element={<AdminDashboard />} />
            <Route path="/admin/logs" element={<AdminActivityLogs />} />
            <Route path="/admin/settings" element={<Settings />} />
          </Route>

          {/* Recipient Routes */}
          <Route element={
            <ProtectedRoute allowedRoles={['recipient']}>
              <DashboardLayout userRole="recipient" />
            </ProtectedRoute>
          }>
            <Route path="/recipient" element={<Navigate to="/recipient/dashboard" replace />} />
            <Route path="/recipient/dashboard" element={<RecipientDashboard />} />
            <Route path="/recipient/requests" element={<RequestFood />} />
            <Route path="/recipient/history" element={<DonorHistory />} />
            <Route path="/recipient/settings" element={<Settings />} />
          </Route>

          {/* Analyst Routes */}
          <Route element={
            <ProtectedRoute allowedRoles={['analyst']}>
              <DashboardLayout userRole="analyst" />
            </ProtectedRoute>
          }>
            <Route path="/analyst" element={<Navigate to="/analyst/dashboard" replace />} />
            <Route path="/analyst/dashboard" element={<AnalystDashboard />} />
            <Route path="/analyst/analytics" element={<DonorAnalytics />} />
            <Route path="/analyst/reports" element={<AnalystDashboard />} />
            <Route path="/analyst/settings" element={<Settings />} />
          </Route>

          <Route path="/unauthorized" element={
            <div className="min-h-screen flex items-center justify-center bg-background">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-error mb-4">Unauthorized</h1>
                <p className="text-text-secondary mb-6">You don't have permission to access this page.</p>
                <Navigate to="/login" replace />
              </div>
            </div>
          } />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
