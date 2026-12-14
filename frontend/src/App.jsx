// src/App.jsx
//
// Root component. Phase 2 adds the full auth flow: public /login and
// /register, plus /dashboard and /profile behind PrivateRoute. The old
// Phase 1 ScaffoldStatus page moves to /status for debugging convenience.
// Phase 3 will replace "/" with the real Home Screen (From/To search).

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';

import ScaffoldStatus from './pages/ScaffoldStatus.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Profile from './pages/Profile.jsx';
import CommunityExperiences from './pages/CommunityExperiences.jsx';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-center" />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/status" element={<ScaffoldStatus />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/community" element={<CommunityExperiences />} />
          <Route path="/benchmark" element={<Navigate to="/community" replace />} />

          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
