// src/context/AuthContext.jsx
//
// Global auth state — now fully wired to the backend (Phase 2).
// Token is stored in localStorage (and mirrored as an httpOnly cookie by
// the backend). On mount we validate any stored token against
// GET /api/auth/profile so refreshing the page doesn't lose the session.

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../config/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    const { data } = await api.get('/auth/profile');
    setUser(data.user);
    return data.user;
  }, []);

  // On mount, try to restore session from a stored token.
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    fetchProfile()
      .catch(() => {
        // Token invalid/expired — clear it silently, user lands on public pages.
        localStorage.removeItem('token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [fetchProfile]);

  // If the axios interceptor sees a 401 anywhere in the app, it dispatches
  // this event instead of importing react-router directly (keeps api.js
  // framework-agnostic). We just clear local state here; PrivateRoute
  // handles the actual redirect to /login on next render.
  useEffect(() => {
    const handleUnauthorized = () => {
      localStorage.removeItem('token');
      setUser(null);
    };
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, []);

  const register = useCallback(async ({ name, email, phone, password }) => {
    const { data } = await api.post('/auth/register', { name, email, phone, password });
    localStorage.setItem('token', data.token);
    setUser(data.user);
    return data.user;
  }, []);

  // Note: "Remember me" is honored server-side too — the httpOnly cookie the
  // backend sets always expires per JWT_COOKIE_EXPIRES_DAYS. Client-side, the
  // token always goes in localStorage (api.js reads from there); unchecking
  // "remember me" is a UX signal we could later use to shorten the JWT's own
  // expiry on the backend, rather than juggling two storage locations here.
  const login = useCallback(async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Even if the network call fails, we still clear local state below.
    } finally {
      localStorage.removeItem('token');
      setUser(null);
    }
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const { data } = await api.put('/auth/profile', updates);
    setUser(data.user);
    return data.user;
  }, []);

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    refreshProfile: fetchProfile,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}

export default AuthContext;
