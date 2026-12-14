// src/components/PrivateRoute.jsx
//
// Wraps any route that requires authentication (Dashboard, Profile, and
// later Trip Planner). Redirects to /login if there's no authenticated
// user once the initial session check has finished, and remembers where
// the user was headed so login can send them back.

import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loader from './Loader.jsx';

export default function PrivateRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullScreen label="Checking your session…" />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
