import { Outlet, Navigate, useLocation } from 'react-router-dom';
import AppShell from './components/AppShell';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) return null;
  if (!user || (user as any).anonymous) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  return <AppShell><Outlet/></AppShell>;
}
