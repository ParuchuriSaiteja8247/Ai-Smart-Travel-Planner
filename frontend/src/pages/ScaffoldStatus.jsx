// src/pages/ScaffoldStatus.jsx
//
// Temporary Phase 1 landing screen. It pings the backend /api/health
// endpoint to prove the frontend <-> backend <-> MongoDB chain works
// end-to-end before any real features are built. Gets replaced by the
// real Home Screen (From/To/Date search) in Phase 3.

import { useEffect, useState } from 'react';
import api from '../config/api.js';

const PHASES = [
  { n: 1, label: 'Project scaffold, MongoDB, env, auth infra', done: true },
  { n: 2, label: 'Login / Register, JWT, User dashboard', done: false },
  { n: 3, label: 'Google Maps: GPS, search, route drawing', done: false },
  { n: 4, label: 'Travel comparison engine', done: false },
  { n: 5, label: 'Hotel search + map', done: false },
  { n: 6, label: 'Nearby places', done: false },
  { n: 7, label: 'AI recommendation engine', done: false },
  { n: 8, label: 'Expense calculator, timeline, weather, notifications', done: false },
  { n: 9, label: 'Admin dashboard', done: false },
];

export default function ScaffoldStatus() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/health')
      .then((res) => setHealth(res.data))
      .catch(() => setError('Backend unreachable — start it with `npm run dev` in /backend'));
  }, []);

  return (
    <div className="min-h-screen bg-brand-900 text-white flex items-center justify-center px-4">
      <div className="max-w-xl w-full">
        <p className="text-route-amber font-display font-semibold tracking-wide text-sm uppercase mb-2">
          Smart Travel Planner
        </p>
        <h1 className="text-3xl font-display font-bold mb-6">Phase 1 scaffold is live</h1>

        <div className="card bg-white/5 border-white/10 mb-6">
          <p className="text-sm text-slate-300 mb-1">Backend connection</p>
          {health && (
            <p className="text-route-teal font-medium">
              ✅ API healthy — database: {health.database}
            </p>
          )}
          {error && <p className="text-red-400 font-medium">❌ {error}</p>}
          {!health && !error && <p className="text-slate-400">Checking…</p>}
        </div>

        <ol className="space-y-2">
          {PHASES.map((p) => (
            <li key={p.n} className="flex items-center gap-3 text-sm">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                  p.done ? 'bg-route-teal text-brand-900' : 'bg-white/10 text-slate-400'
                }`}
              >
                {p.n}
              </span>
              <span className={p.done ? 'text-white' : 'text-slate-400'}>{p.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
