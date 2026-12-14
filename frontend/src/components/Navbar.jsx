// src/components/Navbar.jsx

import { Link, useNavigate } from 'react-router-dom';
import { MapPinned, User, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2 font-display font-bold text-brand-900">
          <MapPinned className="text-route-amber" size={22} />
          Smart Travel Planner
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          <Link
            to="/community"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-all"
          >
            <span>Real Budgets & Stories</span>
            <span className="text-[10px] bg-brand-600 text-white font-bold px-1.5 py-0.2 rounded-full">New</span>
          </Link>

          <Link
            to="/profile"
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-brand-600 transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center overflow-hidden">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User size={16} />
              )}
            </span>
            <span className="hidden sm:inline">{user?.name}</span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-600 transition-colors"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
