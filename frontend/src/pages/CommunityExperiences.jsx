// src/pages/CommunityExperiences.jsx
//
// Community Trips & Real Budget Benchmarking Page.
// Allows users to:
// 1. Run "Budget Reality Checks" comparing their planned budget against experienced travelers' actual spends
// 2. Discover tested hotels, restaurants, visited places, and on-ground warnings
// 3. Share their own completed trips to guide the community

import { useState, useEffect } from 'react';
import {
  Sparkles,
  PlusCircle,
  Search,
  Filter,
  ThumbsUp,
  MapPin,
  Calendar,
  Hotel,
  Utensils,
  AlertTriangle,
  Lightbulb,
  Compass,
  ArrowRight,
  TrendingUp,
  Share2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import BenchmarkComparator from '../components/BenchmarkComparator.jsx';
import ShareTripModal from '../components/ShareTripModal.jsx';
import experienceService from '../services/experienceService.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function CommunityExperiences() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('benchmark'); // 'benchmark' | 'feed'
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Feed state
  const [experiences, setExperiences] = useState([]);
  const [loadingFeed, setLoadingFeed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedCityFilter, setSelectedCityFilter] = useState('');
  const [selectedTripModal, setSelectedTripModal] = useState(null);

  const fetchFeed = async () => {
    setLoadingFeed(true);
    try {
      const data = await experienceService.getExperiences({
        search: searchQuery || undefined,
        travelStyle: selectedStyle !== 'all' ? selectedStyle : undefined,
        city: selectedCityFilter || undefined,
      });
      if (data?.experiences) {
        setExperiences(data.experiences);
      }
    } catch (err) {
      toast.error('Failed to load community experiences');
    } finally {
      setLoadingFeed(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'feed') {
      fetchFeed();
    }
  }, [activeTab, selectedStyle, selectedCityFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchFeed();
  };

  const handleUpvote = async (tripId, e) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please log in to upvote trip experiences');
      return;
    }

    try {
      const res = await experienceService.upvoteExperience(tripId);
      setExperiences((prev) =>
        prev.map((t) => (t._id === tripId ? { ...t, upvotes: res.upvotes } : t))
      );
      toast.success(res.hasUpvoted ? 'Upvoted!' : 'Upvote removed');
    } catch (err) {
      toast.error('Failed to register upvote');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-gradient-to-r from-brand-900 via-brand-800 to-brand-700 text-white py-12 px-4 border-b border-brand-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-route-amber text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles size={14} /> Community Travel Echo & Real Budgets
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
              Real Budgets, Tested Hotels & Honest Places
            </h1>
            <p className="text-brand-100 text-sm sm:text-base leading-relaxed">
              No guesswork. Compare your planned budget against actual expenses logged by travelers who
              have already been there, and discover their favorite stays and secret food spots.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => setIsShareModalOpen(true)}
              className="px-5 py-3 rounded-xl bg-route-amber hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle size={18} />
              Share My Trip & Expenses
            </button>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-slate-200 mb-8 pb-1">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('benchmark')}
              className={`pb-3 text-sm font-bold font-display transition-all relative flex items-center gap-2 ${
                activeTab === 'benchmark'
                  ? 'text-brand-600'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <TrendingUp size={17} />
              Budget Reality Check
              {activeTab === 'benchmark' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('feed')}
              className={`pb-3 text-sm font-bold font-display transition-all relative flex items-center gap-2 ${
                activeTab === 'feed'
                  ? 'text-brand-600'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Compass size={17} />
              Explore Community Itineraries
              {activeTab === 'feed' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full" />
              )}
            </button>
          </div>

          <span className="hidden sm:inline text-xs text-slate-400 font-medium">
            Crowdsourced by verified travelers
          </span>
        </div>

        {/* Tab 1: Budget Reality Check Comparator */}
        {activeTab === 'benchmark' && (
          <BenchmarkComparator
            onSelectTrip={(trip) => {
              setSelectedTripModal(trip);
            }}
          />
        )}

        {/* Tab 2: Community Stories Feed */}
        {activeTab === 'feed' && (
          <div className="space-y-6">
            {/* Filters & Search */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
                <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search city, hotel, dish, or place..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </form>

              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  <Filter size={13} /> Style:
                </span>
                {['all', 'budget', 'mid-range', 'luxury', 'backpacker'].map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all ${
                      selectedStyle === style
                        ? 'bg-brand-500 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Stories Grid */}
            {loadingFeed ? (
              <div className="py-20 text-center text-slate-400 text-sm">
                Loading community travel stories...
              </div>
            ) : experiences.length === 0 ? (
              <div className="card text-center py-16">
                <Compass className="mx-auto text-slate-400 mb-3" size={32} />
                <h3 className="font-bold text-slate-800 mb-1">No trip logs found</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Be the first traveler to share your budget and visited spots for this query!
                </p>
                <button
                  onClick={() => setIsShareModalOpen(true)}
                  className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
                >
                  <PlusCircle size={15} /> Share My Trip
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {experiences.map((exp) => (
                  <div
                    key={exp._id}
                    onClick={() => setSelectedTripModal(exp)}
                    className="card hover:border-brand-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Author Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs overflow-hidden">
                            {exp.authorAvatar ? (
                              <img
                                src={exp.authorAvatar}
                                alt={exp.authorName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              exp.authorName?.charAt(0) || 'T'
                            )}
                          </div>
                          <div>
                            <span className="font-semibold text-xs text-slate-900 block">
                              {exp.authorName}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {exp.monthVisited} • {exp.durationDays} Days
                            </span>
                          </div>
                        </div>

                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-50 text-brand-600">
                          {exp.travelStyle}
                        </span>
                      </div>

                      {/* Title & Destination */}
                      <div>
                        <span className="text-xs font-bold text-route-amber flex items-center gap-1 mb-0.5">
                          <MapPin size={12} /> {exp.destination?.city}
                        </span>
                        <h3 className="font-bold font-display text-slate-900 text-sm line-clamp-2 leading-snug">
                          {exp.title}
                        </h3>
                      </div>

                      {/* Total Spent Badge */}
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-baseline justify-between">
                        <div>
                          <span className="text-[11px] text-slate-500 block">Total Spent</span>
                          <span className="text-lg font-bold font-display text-brand-900">
                            ₹{exp.totalSpent?.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          ~₹{Math.round(exp.totalSpent / Math.max(1, exp.durationDays)).toLocaleString('en-IN')} / day
                        </span>
                      </div>

                      {/* Highlights */}
                      <div className="space-y-1.5 text-xs text-slate-600">
                        {exp.hotels?.[0] && (
                          <div className="flex items-start gap-1.5 line-clamp-1">
                            <Hotel size={14} className="text-brand-500 shrink-0 mt-0.5" />
                            <span>
                              <span className="font-medium text-slate-800">{exp.hotels[0].name}</span> (₹{exp.hotels[0].costPerNight}/n)
                            </span>
                          </div>
                        )}
                        {exp.restaurants?.[0] && (
                          <div className="flex items-start gap-1.5 line-clamp-1">
                            <Utensils size={14} className="text-route-amber shrink-0 mt-0.5" />
                            <span>
                              <span className="font-medium text-slate-800">{exp.restaurants[0].name}</span>: {exp.restaurants[0].recommendedDish}
                            </span>
                          </div>
                        )}
                        {exp.proTips?.[0] && (
                          <div className="flex items-start gap-1.5 line-clamp-1 text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md text-[11px]">
                            <Lightbulb size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                            <span className="truncate">{exp.proTips[0]}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={(e) => handleUpvote(exp._id, e)}
                        className="inline-flex items-center gap-1.5 text-slate-500 hover:text-brand-600 font-semibold px-2 py-1 rounded-md hover:bg-brand-50 transition-colors"
                      >
                        <ThumbsUp size={14} />
                        <span>{exp.upvotes || 0} Helpful</span>
                      </button>

                      <span className="text-brand-600 font-semibold inline-flex items-center gap-1">
                        Read Story <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Single Trip Story Detail Modal */}
      {selectedTripModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl my-8 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-900 to-brand-800 px-6 py-5 text-white flex items-start justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-route-amber block mb-1">
                  📍 {selectedTripModal.destination?.city} • {selectedTripModal.durationDays} Days • {selectedTripModal.travelStyle}
                </span>
                <h2 className="text-xl font-bold font-display leading-snug">
                  {selectedTripModal.title}
                </h2>
                <p className="text-xs text-brand-100 mt-1">
                  Shared by {selectedTripModal.authorName} ({selectedTripModal.monthVisited})
                </p>
              </div>
              <button
                onClick={() => setSelectedTripModal(null)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
              {/* Total & Breakdown */}
              <div className="p-4 bg-brand-50/60 rounded-xl border border-brand-200 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate-600 uppercase">Actual Total Spent</span>
                  <span className="text-2xl font-bold font-display text-brand-900">
                    ₹{selectedTripModal.totalSpent?.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">🏨 Stays</span>
                    <span className="font-bold text-slate-800">
                      ₹{selectedTripModal.costBreakdown?.accommodation?.toLocaleString('en-IN') || 0}
                    </span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">🍽️ Dining</span>
                    <span className="font-bold text-slate-800">
                      ₹{selectedTripModal.costBreakdown?.food?.toLocaleString('en-IN') || 0}
                    </span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">🛵 Commute</span>
                    <span className="font-bold text-slate-800">
                      ₹{selectedTripModal.costBreakdown?.transport?.toLocaleString('en-IN') || 0}
                    </span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">🎟️ Sights</span>
                    <span className="font-bold text-slate-800">
                      ₹{selectedTripModal.costBreakdown?.activities?.toLocaleString('en-IN') || 0}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tested Hotels */}
              {selectedTripModal.hotels?.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Hotel size={16} className="text-brand-500" /> Hotels & Stays
                  </h4>
                  <div className="space-y-2">
                    {selectedTripModal.hotels.map((h, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-900">{h.name}</span>
                          <span className="text-brand-600">₹{h.costPerNight} / night</span>
                        </div>
                        {h.area && <p className="text-slate-500">📍 {h.area} • {h.stayType}</p>}
                        {h.review && <p className="text-slate-600 italic">"{h.review}"</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tested Eateries */}
              {selectedTripModal.restaurants?.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Utensils size={16} className="text-route-amber" /> Cafes & Restaurants
                  </h4>
                  <div className="space-y-2">
                    {selectedTripModal.restaurants.map((r, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-900">{r.name}</span>
                          <span className="text-slate-700">₹{r.avgCostPerMeal} avg / meal</span>
                        </div>
                        {r.recommendedDish && (
                          <p className="text-slate-600">
                            Must Try: <span className="font-semibold text-slate-900">{r.recommendedDish}</span> ({r.vibe})
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visited Places */}
              {selectedTripModal.visitedPlaces?.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <MapPin size={16} className="text-route-teal" /> Visited Places & Attractions
                  </h4>
                  <div className="space-y-2">
                    {selectedTripModal.visitedPlaces.map((p, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-900">{p.name}</span>
                          <span className="text-slate-600">{p.entryCost === 0 ? 'Free Entry' : `₹${p.entryCost}`}</span>
                        </div>
                        {p.highlight && <p className="text-slate-600">"{p.highlight}"</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Pro Tips */}
              {selectedTripModal.proTips?.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-emerald-800 flex items-center gap-1.5">
                    <Lightbulb size={16} className="text-emerald-600" /> Traveler Pro Tips
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {selectedTripModal.proTips.map((tip, i) => (
                      <li key={i} className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200/80">
                        💡 {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Things to Avoid */}
              {selectedTripModal.thingsToAvoid?.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-amber-800 flex items-center gap-1.5">
                    <AlertTriangle size={16} className="text-amber-600" /> Things to Avoid / On-Ground Warnings
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {selectedTripModal.thingsToAvoid.map((avoid, i) => (
                      <li key={i} className="p-2.5 rounded-lg bg-amber-50/60 border border-amber-200/80">
                        ⚠️ {avoid}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => handleUpvote(selectedTripModal._id, e)}
                className="btn-primary gap-1.5 text-xs py-2 px-4"
              >
                <ThumbsUp size={14} /> Helpful ({selectedTripModal.upvotes || 0})
              </button>

              <button
                type="button"
                onClick={() => setSelectedTripModal(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Trip Modal */}
      <ShareTripModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        onCreated={() => {
          if (activeTab === 'feed') fetchFeed();
        }}
      />
    </div>
  );
}
