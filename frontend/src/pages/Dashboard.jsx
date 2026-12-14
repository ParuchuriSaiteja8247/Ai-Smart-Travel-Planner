// src/pages/Dashboard.jsx
//
// Phase 2 scope: layout + auth-gated shell only. "Upcoming Trips",
// "Saved Hotels", and "Saved Routes" show empty states with mock structure —
// they get wired to real data in Phase 4 (travel), Phase 5 (hotels), and
// Phase 8 (saved trips) respectively.

import { Link } from 'react-router-dom';
import { Compass, Hotel, Route, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';

function EmptyCard({ icon: Icon, title, message }) {
  return (
    <div className="card flex flex-col items-center text-center py-10">
      <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center mb-3">
        <Icon size={22} />
      </div>
      <h3 className="font-display font-semibold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500">{message}</p>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-900">Welcome, {user?.name?.split(' ')[0]} 👋</h1>
            <p className="text-slate-500 text-sm mt-1">Here's what's happening with your trips.</p>
          </div>

          <Link to="/plan" className="btn-primary gap-2">
            <PlusCircle size={18} />
            Book Trip
          </Link>
        </div>

        {/* New Feature Spotlight: Budget Reality Check */}
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-brand-900 via-brand-800 to-brand-700 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-route-amber text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              ✨ New Feature
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
              Budget Reality Check & Real Traveler Logs
            </h2>
            <p className="text-sm text-brand-100 leading-relaxed">
              Planning a trip? Don't rely on guesswork. Compare your intended budget against verified expenses
              logged by experienced travelers for Goa, Manali, Jaipur, and more. Discover tested hotels, hidden food spots, and real breakdown costs.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/community"
                className="px-4 py-2 rounded-lg bg-route-amber hover:bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-sm"
              >
                Compare Your Budget Now
              </Link>
              <Link
                to="/community"
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm transition-all border border-white/20"
              >
                Explore Real Traveler Stories
              </Link>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <EmptyCard
            icon={Compass}
            title="Upcoming Trips"
            message="No trips planned yet — the route planner arrives in Phase 3."
          />
          <EmptyCard
            icon={Hotel}
            title="Saved Hotels"
            message="Hotels you favorite will show up here — coming in Phase 5."
          />
          <EmptyCard
            icon={Route}
            title="Saved Routes"
            message="Save a route to reuse it later — coming in Phase 3."
          />
        </div>
      </main>
    </div>
  );
}
