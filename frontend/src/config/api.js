// src/config/api.js
//
// Single axios instance for the whole app. All feature modules (auth, trips,
// hotels, admin...) import this instead of calling axios directly, so
// base URL, auth headers, and error handling stay consistent everywhere.

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  withCredentials: true, // send httpOnly auth cookie if present
  timeout: 15000,
});

// Attach bearer token from localStorage (set by AuthContext after login) —
// used as a fallback alongside the httpOnly cookie set by the backend.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Central place to react to auth failures. This file intentionally stays
// framework-agnostic (no react-router import), so on a 401 it just dispatches
// a DOM event — AuthContext listens for it and clears local session state,
// and PrivateRoute picks up the resulting isAuthenticated=false on next render.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default api;
