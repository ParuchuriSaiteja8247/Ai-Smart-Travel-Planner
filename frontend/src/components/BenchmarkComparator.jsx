// src/components/BenchmarkComparator.jsx
//
// Core Budget Reality Check engine:
// Compares a user's planned budget against actual expenses logged by experienced travelers.
// Displays real tested hotels, restaurants, visited places, and category feasibility.

import { useState, useEffect } from 'react';
import {
  Compass,
  Hotel,
  Utensils,
  Car,
  Ticket,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  TrendingUp,
  MapPin,
  Calendar,
  ThumbsUp,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Copy,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import toast from 'react-hot-toast';
import experienceService from '../services/experienceService.js';

const QUICK_DESTINATIONS = ['Goa', 'Manali', 'Jaipur', 'Udaipur', 'Kerala'];

export default function BenchmarkComparator({ onSelectTrip }) {
  const [city, setCity] = useState('Goa');
  const [durationDays, setDurationDays] = useState(4);
  const [travelStyle, setTravelStyle] = useState('mid-range');
  const [plannedBudget, setPlannedBudget] = useState(20000);

  // Custom breakdown toggle and state
  const [showCustomBreakdown, setShowCustomBreakdown] = useState(false);
  const [plannedAccommodation, setPlannedAccommodation] = useState(9000);
  const [plannedFood, setPlannedFood] = useState(5500);
  const [plannedTransport, setPlannedTransport] = useState(3000);
  const [plannedActivities, setPlannedActivities] = useState(2500);

  const [loading, setLoading] = useState(false);
  const [benchmarkData, setBenchmarkData] = useState(null);

  // Update planned breakdown automatically when total planned budget changes
  useEffect(() => {
    if (!showCustomBreakdown) {
      setPlannedAccommodation(Math.round(plannedBudget * 0.45));
      setPlannedFood(Math.round(plannedBudget * 0.28));
      setPlannedTransport(Math.round(plannedBudget * 0.15));
      setPlannedActivities(Math.round(plannedBudget * 0.12));
    }
  }, [plannedBudget, showCustomBreakdown]);

  // Fetch benchmark data
  const fetchBenchmark = async () => {
    setLoading(true);
    try {
      const breakdown = showCustomBreakdown
        ? {
            accommodation: Number(plannedAccommodation),
            food: Number(plannedFood),
            transport: Number(plannedTransport),
            activities: Number(plannedActivities),
          }
        : undefined;

      const data = await experienceService.getBenchmark({
        city,
        durationDays,
        travelStyle,
        plannedBudget,
        plannedBreakdown: breakdown,
      });

      if (data?.benchmark) {
        setBenchmarkData(data.benchmark);
      }
    } catch (err) {
      toast.error('Unable to fetch benchmark data for this destination');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBenchmark();
  }, [city, durationDays, travelStyle]);

  const handleRunComparison = (e) => {
    e.preventDefault();
    fetchBenchmark();
  };

  return (
    <div className="space-y-8">
      {/* Search / Config Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles size={14} /> Peer Intelligence & Budget Reality Check
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
              Compare Your Budget vs. Real Traveler Spending
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Enter your planned trip details below. We'll benchmark it against actual on-ground expenses,
              hotel rates, and food costs shared by experienced travelers.
            </p>
          </div>

          {/* Quick Destination Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400 font-medium mr-1">Popular:</span>
            {QUICK_DESTINATIONS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setCity(d)}
                className={`px-3 py-1 text-xs rounded-full font-medium transition-all ${
                  city.toLowerCase() === d.toLowerCase()
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleRunComparison} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Destination */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Destination
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 text-slate-400" size={17} />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Goa, Manali, Jaipur"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Trip Duration (Days)
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 text-slate-400" size={17} />
                <input
                  type="number"
                  min="1"
                  max="30"
                  required
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {/* Travel Style */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Travel Style
              </label>
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
              >
                <option value="budget">Budget Backpacker</option>
                <option value="mid-range">Mid-Range Comfort</option>
                <option value="luxury">Luxury & Premium</option>
                <option value="couple">Couple Getaway</option>
                <option value="family">Family Trip</option>
              </select>
            </div>

            {/* Planned Total Budget */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Your Planned Budget (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-slate-400 font-semibold text-sm">₹</span>
                <input
                  type="number"
                  min="1000"
                  step="500"
                  required
                  value={plannedBudget}
                  onChange={(e) => setPlannedBudget(Number(e.target.value))}
                  className="w-full pl-8 pr-3 py-2 text-sm font-semibold text-brand-900 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Expand Custom Breakdown */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowCustomBreakdown(!showCustomBreakdown)}
              className="text-xs text-brand-600 hover:text-brand-700 font-semibold inline-flex items-center gap-1.5"
            >
              {showCustomBreakdown ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              {showCustomBreakdown ? 'Hide Custom Breakdown' : 'Customize Planned Category Breakdown (Hotels, Food, Transport)'}
            </button>

            {showCustomBreakdown && (
              <div className="mt-3 p-4 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">🏨 Stays (₹)</label>
                  <input
                    type="number"
                    value={plannedAccommodation}
                    onChange={(e) => setPlannedAccommodation(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">🍽️ Dining (₹)</label>
                  <input
                    type="number"
                    value={plannedFood}
                    onChange={(e) => setPlannedFood(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">🛵 Commute (₹)</label>
                  <input
                    type="number"
                    value={plannedTransport}
                    onChange={(e) => setPlannedTransport(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">🎟️ Sights (₹)</label>
                  <input
                    type="number"
                    value={plannedActivities}
                    onChange={(e) => setPlannedActivities(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary gap-2 text-sm py-2 px-6"
            >
              {loading ? 'Analyzing Traveler Logs...' : 'Recalculate Benchmark'}
            </button>
          </div>
        </form>
      </div>

      {/* Benchmark Results */}
      {benchmarkData && (
        <div className="space-y-6">
          {/* Feasibility Banner */}
          <div
            className={`p-6 rounded-2xl border transition-all ${
              benchmarkData.feasibilityScore >= 90
                ? 'bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent border-emerald-300 text-emerald-950'
                : benchmarkData.feasibilityScore >= 75
                ? 'bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-transparent border-amber-300 text-amber-950'
                : 'bg-gradient-to-r from-rose-500/10 via-orange-500/5 to-transparent border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    benchmarkData.feasibilityScore >= 90
                      ? 'bg-emerald-500 text-white'
                      : benchmarkData.feasibilityScore >= 75
                      ? 'bg-amber-500 text-white'
                      : 'bg-rose-500 text-white'
                  }`}
                >
                  {benchmarkData.feasibilityScore >= 90 ? (
                    <CheckCircle2 size={24} />
                  ) : (
                    <AlertTriangle size={24} />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/80 border border-current shadow-xs">
                      Feasibility: {benchmarkData.feasibilityStatus}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Based on {benchmarkData.logsAnalyzedCount} experienced traveler logs
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-slate-900">
                    {benchmarkData.summaryMessage}
                  </h3>
                </div>
              </div>

              {/* Score Meter */}
              <div className="bg-white/90 backdrop-blur rounded-xl p-3 border border-slate-200/80 shadow-xs min-w-[160px] text-center">
                <span className="text-xs text-slate-500 font-medium block">Budget Alignment</span>
                <span className="text-2xl font-bold font-display text-slate-900">
                  {benchmarkData.feasibilityScore}%
                </span>
                <div className="w-full bg-slate-100 rounded-full h-2 mt-1.5 overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      benchmarkData.feasibilityScore >= 90
                        ? 'bg-emerald-500'
                        : benchmarkData.feasibilityScore >= 75
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${Math.min(100, benchmarkData.feasibilityScore)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Side-by-Side Budget Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Your Planned Budget */}
            <div className="card border-brand-200 bg-gradient-to-br from-brand-50/50 to-white">
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-wider block mb-1">
                Your Planned Allocation
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-display text-brand-900">
                  ₹{benchmarkData.userBudget.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-500">for {benchmarkData.durationDays} days</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Approx. ₹{Math.round(benchmarkData.userBudget / benchmarkData.durationDays).toLocaleString('en-IN')} / day planned
              </p>
            </div>

            {/* Card 2: Experienced Travelers' Average */}
            <div className="card border-slate-200">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                Real Traveler Actual Average
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-display text-slate-900">
                  ₹{benchmarkData.experiencedAvgBudget.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-500">actual spent</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Approx. ₹{Math.round(benchmarkData.experiencedAvgBudget / benchmarkData.durationDays).toLocaleString('en-IN')} / day verified spend
              </p>
            </div>

            {/* Card 3: Difference / Variance */}
            <div className="card border-slate-200">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                Budget Variance
              </span>
              <div className="flex items-baseline gap-1">
                <span
                  className={`text-3xl font-bold font-display ${
                    benchmarkData.variance >= 0 ? 'text-emerald-600' : 'text-amber-600'
                  }`}
                >
                  {benchmarkData.variance >= 0 ? '+' : ''}₹{benchmarkData.variance.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-500">
                  {benchmarkData.variance >= 0 ? 'surplus cushion' : 'potential shortfall'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {benchmarkData.variance >= 0
                  ? 'Safe cushion for spontaneous shopping or upscale cafes.'
                  : 'Consider opting for budget hostels or scooter rentals.'}
              </p>
            </div>
          </div>

          {/* Category Breakdown Comparison */}
          <div className="card">
            <h3 className="text-lg font-bold font-display text-slate-900 mb-1">
              Category-by-Category Spend Reality Check
            </h3>
            <p className="text-slate-500 text-xs mb-6">
              Compare your allocated funds against historical actuals in each major category.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benchmarkData.categories?.map((cat) => {
                const diff = cat.planned - cat.experiencedAvg;
                const isUnder = diff < -500;
                const isOver = diff > 1000;

                return (
                  <div key={cat.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {cat.id === 'accommodation' && <Hotel size={18} className="text-brand-500" />}
                        {cat.id === 'food' && <Utensils size={18} className="text-route-amber" />}
                        {cat.id === 'transport' && <Car size={18} className="text-route-teal" />}
                        {cat.id === 'activities' && <Ticket size={18} className="text-purple-500" />}
                        <span className="font-semibold text-sm text-slate-800">{cat.name}</span>
                      </div>

                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          isUnder
                            ? 'bg-rose-100 text-rose-700'
                            : isOver
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {isUnder
                          ? `₹${Math.abs(diff).toLocaleString('en-IN')} below avg`
                          : isOver
                          ? `₹${diff.toLocaleString('en-IN')} buffer`
                          : 'Optimal range'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Your Planned</span>
                        <span className="font-bold text-slate-900 text-sm">
                          ₹{cat.planned.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Experienced Traveler Actual</span>
                        <span className="font-bold text-slate-700 text-sm">
                          ₹{cat.experiencedAvg.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Comparative Visual Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Planned vs Verified</span>
                        <span>
                          {Math.round((cat.planned / Math.max(1, cat.experiencedAvg)) * 100)}% of avg
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden flex">
                        <div
                          className={`h-1.5 rounded-full ${
                            isUnder ? 'bg-amber-500' : 'bg-brand-500'
                          }`}
                          style={{
                            width: `${Math.min(100, (cat.planned / Math.max(1, cat.experiencedAvg)) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Smart Insights / Tips */}
            {benchmarkData.insights?.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Data-Driven Recommendations
                </h4>
                {benchmarkData.insights.map((insight, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 p-3 rounded-xl text-xs font-medium ${
                      insight.type === 'warning'
                        ? 'bg-amber-50 text-amber-900 border border-amber-200'
                        : 'bg-brand-50 text-brand-900 border border-brand-200'
                    }`}
                  >
                    {insight.type === 'warning' ? (
                      <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    ) : (
                      <Sparkles size={16} className="text-brand-600 shrink-0 mt-0.5" />
                    )}
                    <span>{insight.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tested Hotels & Restaurants */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tested Hotels */}
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Hotel size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold font-display text-slate-900">
                      Tested Stays by Real Travelers
                    </h4>
                    <p className="text-xs text-slate-500">Verified rates paid on-ground</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {benchmarkData.testedHotels?.map((h, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-brand-300 transition-all flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">{h.name}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {h.stayType || 'Stay'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">📍 {h.area || benchmarkData.destination}</p>
                      {h.review && (
                        <p className="text-xs text-slate-600 italic">"{h.review}"</p>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-bold text-brand-600">
                        ₹{h.costPerNight?.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-slate-400 block">/ night</span>
                      <span className="text-xs font-bold text-amber-500 flex items-center justify-end gap-1 mt-1">
                        ★ {h.rating || 4.5}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tested Restaurants */}
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-route-amber flex items-center justify-center">
                    <Utensils size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold font-display text-slate-900">
                      Top Cafes & Eats by Real Travelers
                    </h4>
                    <p className="text-xs text-slate-500">Actual bill averages & must-order dishes</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {benchmarkData.testedRestaurants?.map((r, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-amber-300 transition-all flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">{r.name}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800">
                          {r.vibe || 'Dining'}
                        </span>
                      </div>
                      {r.recommendedDish && (
                        <p className="text-xs text-slate-600">
                          🍲 Must Try: <span className="font-medium text-slate-900">{r.recommendedDish}</span>
                        </p>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-bold text-slate-900">
                        ₹{r.avgCostPerMeal?.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-slate-400 block">avg / meal</span>
                      <span className="text-xs font-bold text-amber-500 flex items-center justify-end gap-1 mt-1">
                        ★ {r.rating || 4.7}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visited Places Highlights */}
          {benchmarkData.testedPlaces?.length > 0 && (
            <div className="card space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-route-teal flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold font-display text-slate-900">
                    Visited Places & Must-See Sights
                  </h4>
                  <p className="text-xs text-slate-500">Real entry fees & on-ground timing tips</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {benchmarkData.testedPlaces.map((pl, idx) => (
                  <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-slate-900 line-clamp-1">{pl.name}</span>
                      <span className="text-[11px] font-bold text-slate-600">
                        {pl.entryCost === 0 ? 'Free' : `₹${pl.entryCost}`}
                      </span>
                    </div>
                    {pl.highlight && (
                      <p className="text-xs text-slate-600 line-clamp-2">"{pl.highlight}"</p>
                    )}
                    <span className="text-[10px] text-brand-600 font-medium block">
                      ★ {pl.rating || 4.8} / 5
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Similar Community Trips Matching This Budget */}
          {benchmarkData.matchingTrips?.length > 0 && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900">
                    Community Trips Matching Your Budget
                  </h3>
                  <p className="text-xs text-slate-500">
                    Real itineraries completed by travelers with similar budgets in {benchmarkData.destination}.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {benchmarkData.matchingTrips.map((trip) => (
                  <div
                    key={trip._id}
                    className="card hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                        <span className="font-medium text-slate-700">{trip.authorName}</span>
                        <span className="capitalize px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                          {trip.travelStyle}
                        </span>
                      </div>

                      <h4 className="font-bold text-slate-900 text-sm line-clamp-2 mb-2">
                        {trip.title}
                      </h4>

                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-xl font-bold font-display text-brand-600">
                          ₹{trip.totalSpent?.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-400">for {trip.durationDays} days</span>
                      </div>

                      {trip.hotels?.[0] && (
                        <div className="text-xs text-slate-600 mb-1">
                          🏨 Stay: <span className="font-medium">{trip.hotels[0].name}</span>
                        </div>
                      )}
                      {trip.restaurants?.[0] && (
                        <div className="text-xs text-slate-600 mb-1">
                          🍽️ Eat: <span className="font-medium">{trip.restaurants[0].name}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 flex items-center gap-1">
                        <ThumbsUp size={13} className="text-slate-400" /> {trip.upvotes || 0}
                      </span>
                      {onSelectTrip && (
                        <button
                          type="button"
                          onClick={() => onSelectTrip(trip)}
                          className="text-brand-600 hover:text-brand-700 font-semibold inline-flex items-center gap-1"
                        >
                          View Full Story <ArrowRight size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
