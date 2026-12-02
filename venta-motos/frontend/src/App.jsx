import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Box, CircularProgress, ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './theme/theme';
import { AuthProvider, useAuth } from './components/AuthContext';
import ProtectedRoute, { homeFor } from './components/ProtectedRoute';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./components/Login'));
const Register = lazy(() => import('./components/Register'));
const ForgotPassword = lazy(() => import('./components/ForgotPassword'));
const ResetPassword = lazy(() => import('./components/ResetPassword'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const EditorDashboard = lazy(() => import('./pages/editor/Dashboard'));
const ClienteDashboard = lazy(() => import('./pages/cliente/Dashboard'));

function PageLoader() {
  return <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}><CircularProgress color="secondary" aria-label="Cargando página" /></Box>;
}

function Landing() {
  const { user } = useAuth();
  return user ? <Navigate to={homeFor(user.rol)} replace /> : <Home />;
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route element={<ProtectedRoute roles={['admin']} />}><Route path="/admin/dashboard" element={<AdminDashboard />} /></Route>
              <Route element={<ProtectedRoute roles={['editor']} />}><Route path="/editor/dashboard" element={<EditorDashboard />} /></Route>
              <Route element={<ProtectedRoute roles={['cliente']} />}><Route path="/cliente/dashboard" element={<ClienteDashboard />} /></Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
