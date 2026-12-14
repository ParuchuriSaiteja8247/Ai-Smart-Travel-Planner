// src/components/ShareTripModal.jsx
//
// Modal dialog allowing travelers to share their completed trip budget,
// tested hotels, restaurants, visited places, and on-ground travel tips.

import { useState } from 'react';
import { X, Plus, Trash2, Hotel, Utensils, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import experienceService from '../services/experienceService.js';

export default function ShareTripModal({ isOpen, onClose, onCreated }) {
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [travelStyle, setTravelStyle] = useState('mid-range');
  const [durationDays, setDurationDays] = useState(4);
  const [groupSize, setGroupSize] = useState(2);
  const [monthVisited, setMonthVisited] = useState('Recently');
  const [season, setSeason] = useState('peak');
  const [totalSpent, setTotalSpent] = useState('');

  // Cost breakdown
  const [accommodationCost, setAccommodationCost] = useState('');
  const [foodCost, setFoodCost] = useState('');
  const [transportCost, setTransportCost] = useState('');
  const [activitiesCost, setActivitiesCost] = useState('');
  const [shoppingCost, setShoppingCost] = useState('');

  // Hotels list
  const [hotels, setHotels] = useState([
    { name: '', costPerNight: '', rating: 5, area: '', stayType: 'Boutique Hotel', review: '' },
  ]);

  // Restaurants list
  const [restaurants, setRestaurants] = useState([
    { name: '', avgCostPerMeal: '', rating: 5, recommendedDish: '', vibe: 'Cafe' },
  ]);

  // Visited places list
  const [visitedPlaces, setVisitedPlaces] = useState([
    { name: '', category: 'heritage', entryCost: 0, rating: 5, highlight: '' },
  ]);

  // Tips
  const [proTipInput, setProTipInput] = useState('');
  const [proTips, setProTips] = useState([]);
  const [avoidInput, setAvoidInput] = useState('');
  const [thingsToAvoid, setThingsToAvoid] = useState([]);

  if (!isOpen) return null;

  const handleAddHotel = () => {
    setHotels([
      ...hotels,
      { name: '', costPerNight: '', rating: 5, area: '', stayType: 'Boutique Hotel', review: '' },
    ]);
  };

  const handleRemoveHotel = (index) => {
    setHotels(hotels.filter((_, i) => i !== index));
  };

  const handleUpdateHotel = (index, field, value) => {
    const updated = [...hotels];
    updated[index][field] = value;
    setHotels(updated);
  };

  const handleAddRestaurant = () => {
    setRestaurants([
      ...restaurants,
      { name: '', avgCostPerMeal: '', rating: 5, recommendedDish: '', vibe: 'Cafe' },
    ]);
  };

  const handleRemoveRestaurant = (index) => {
    setRestaurants(restaurants.filter((_, i) => i !== index));
  };

  const handleUpdateRestaurant = (index, field, value) => {
    const updated = [...restaurants];
    updated[index][field] = value;
    setRestaurants(updated);
  };

  const handleAddPlace = () => {
    setVisitedPlaces([
      ...visitedPlaces,
      { name: '', category: 'heritage', entryCost: 0, rating: 5, highlight: '' },
    ]);
  };

  const handleRemovePlace = (index) => {
    setVisitedPlaces(visitedPlaces.filter((_, i) => i !== index));
  };

  const handleUpdatePlace = (index, field, value) => {
    const updated = [...visitedPlaces];
    updated[index][field] = value;
    setVisitedPlaces(updated);
  };

  const handleAddTip = () => {
    if (proTipInput.trim()) {
      setProTips([...proTips, proTipInput.trim()]);
      setProTipInput('');
    }
  };

  const handleAddAvoid = () => {
    if (avoidInput.trim()) {
      setThingsToAvoid([...thingsToAvoid, avoidInput.trim()]);
      setAvoidInput('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !city.trim() || !totalSpent) {
      toast.error('Please enter a trip title, destination city, and total spent amount.');
      return;
    }

    setSubmitting(true);
    try {
      const cleanHotels = hotels
        .filter((h) => h.name.trim())
        .map((h) => ({
          ...h,
          costPerNight: Number(h.costPerNight) || 0,
          rating: Number(h.rating) || 5,
        }));

      const cleanRestaurants = restaurants
        .filter((r) => r.name.trim())
        .map((r) => ({
          ...r,
          avgCostPerMeal: Number(r.avgCostPerMeal) || 0,
          rating: Number(r.rating) || 5,
        }));

      const cleanPlaces = visitedPlaces
        .filter((p) => p.name.trim())
        .map((p) => ({
          ...p,
          entryCost: Number(p.entryCost) || 0,
          rating: Number(p.rating) || 5,
        }));

      await experienceService.createExperience({
        title,
        destination: { city, state: stateName, country: 'India' },
        travelStyle,
        durationDays: Number(durationDays),
        groupSize: Number(groupSize),
        monthVisited,
        season,
        totalSpent: Number(totalSpent),
        costBreakdown: {
          accommodation: Number(accommodationCost) || 0,
          food: Number(foodCost) || 0,
          transport: Number(transportCost) || 0,
          activities: Number(activitiesCost) || 0,
          shopping: Number(shoppingCost) || 0,
        },
        hotels: cleanHotels,
        restaurants: cleanRestaurants,
        visitedPlaces: cleanPlaces,
        proTips,
        thingsToAvoid,
      });

      toast.success('Your trip experience and budget have been shared!');
      if (onCreated) onCreated();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to share trip experience');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-brand-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-route-amber">
              <Sparkles size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display">Share Your Trip & Real Expenses</h2>
              <p className="text-xs text-brand-100 mt-0.5">
                Help fellow travelers plan realistically with your actual costs, stays, and hidden gems.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 max-h-[78vh] overflow-y-auto space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Trip Overview</h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Trip Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 4 Days in Goa: Beach Cafes, Scooters & Seafood on a Budget"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Destination City *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Goa, Manali, Jaipur"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  State / Region
                </label>
                <input
                  type="text"
                  placeholder="e.g. Goa, Himachal"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Travel Style
                </label>
                <select
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                >
                  <option value="budget">Budget Backpacker</option>
                  <option value="mid-range">Mid-Range Comfort</option>
                  <option value="luxury">Luxury & Premium</option>
                  <option value="couple">Couple Getaway</option>
                  <option value="family">Family Trip</option>
                  <option value="solo">Solo Explorer</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Duration (Days) *
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  required
                  value={durationDays}
                  onChange={(e) => setDurationDays(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  People (Group)
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={groupSize}
                  onChange={(e) => setGroupSize(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Month Visited
                </label>
                <input
                  type="text"
                  placeholder="e.g. November"
                  value={monthVisited}
                  onChange={(e) => setMonthVisited(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Total Spent (₹) *
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 18500"
                  value={totalSpent}
                  onChange={(e) => setTotalSpent(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-semibold text-brand-900 rounded-lg border border-brand-300 bg-brand-50/40 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Granular Cost Breakdown */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Detailed Expense Breakdown (Optional but Recommended)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="block text-xs text-slate-600 mb-1">Stays (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 7000"
                  value={accommodationCost}
                  onChange={(e) => setAccommodationCost(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Dining / Food (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 5000"
                  value={foodCost}
                  onChange={(e) => setFoodCost(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Transport (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 3000"
                  value={transportCost}
                  onChange={(e) => setTransportCost(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Sightseeing (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 2000"
                  value={activitiesCost}
                  onChange={(e) => setActivitiesCost(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Shopping (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 1500"
                  value={shoppingCost}
                  onChange={(e) => setShoppingCost(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
            </div>
          </div>

          {/* Hotels Stayed At */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Hotel size={18} className="text-brand-500" />
                <h3 className="text-sm font-semibold text-slate-800">Hotels & Stays Tested</h3>
              </div>
              <button
                type="button"
                onClick={handleAddHotel}
                className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1"
              >
                <Plus size={14} /> Add Stay
              </button>
            </div>

            {hotels.map((hotel, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    placeholder="Hotel / Hostel Name"
                    value={hotel.name}
                    onChange={(e) => handleUpdateHotel(idx, 'name', e.target.value)}
                    className="sm:col-span-2 px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                  <input
                    type="number"
                    placeholder="₹ Cost / Night"
                    value={hotel.costPerNight}
                    onChange={(e) => handleUpdateHotel(idx, 'costPerNight', e.target.value)}
                    className="px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={hotel.stayType}
                      onChange={(e) => handleUpdateHotel(idx, 'stayType', e.target.value)}
                      className="w-full px-2 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                    >
                      <option value="Hostel">Hostel</option>
                      <option value="Boutique Hotel">Boutique Hotel</option>
                      <option value="Homestay">Homestay</option>
                      <option value="Resort">Resort</option>
                      <option value="Budget Hotel">Budget Hotel</option>
                    </select>
                    {hotels.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveHotel(idx)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Short review: Cleanliness, location, vibes..."
                  value={hotel.review}
                  onChange={(e) => handleUpdateHotel(idx, 'review', e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
            ))}
          </div>

          {/* Restaurants Visited */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Utensils size={18} className="text-route-amber" />
                <h3 className="text-sm font-semibold text-slate-800">Top Food Spots & Cafes</h3>
              </div>
              <button
                type="button"
                onClick={handleAddRestaurant}
                className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1"
              >
                <Plus size={14} /> Add Eatery
              </button>
            </div>

            {restaurants.map((rest, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    placeholder="Restaurant / Cafe Name"
                    value={rest.name}
                    onChange={(e) => handleUpdateRestaurant(idx, 'name', e.target.value)}
                    className="sm:col-span-2 px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                  <input
                    type="number"
                    placeholder="Avg ₹ / Meal"
                    value={rest.avgCostPerMeal}
                    onChange={(e) => handleUpdateRestaurant(idx, 'avgCostPerMeal', e.target.value)}
                    className="px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={rest.vibe}
                      onChange={(e) => handleUpdateRestaurant(idx, 'vibe', e.target.value)}
                      className="w-full px-2 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                    >
                      <option value="Cafe">Cafe</option>
                      <option value="Beach Shack">Beach Shack</option>
                      <option value="Local Street Food">Street Food</option>
                      <option value="Fine Dining">Fine Dining</option>
                      <option value="Family Diner">Family Diner</option>
                      <option value="Rooftop Lounge">Rooftop Lounge</option>
                    </select>
                    {restaurants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveRestaurant(idx)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Must-try dish (e.g. Goan Fish Curry Thali, Woodfired Trout Pizza)"
                  value={rest.recommendedDish}
                  onChange={(e) => handleUpdateRestaurant(idx, 'recommendedDish', e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
            ))}
          </div>

          {/* Visited Places */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-route-teal" />
                <h3 className="text-sm font-semibold text-slate-800">Visited Places & Attractions</h3>
              </div>
              <button
                type="button"
                onClick={handleAddPlace}
                className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1"
              >
                <Plus size={14} /> Add Place
              </button>
            </div>

            {visitedPlaces.map((pl, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    placeholder="Place / Monument Name"
                    value={pl.name}
                    onChange={(e) => handleUpdatePlace(idx, 'name', e.target.value)}
                    className="sm:col-span-2 px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                  <input
                    type="number"
                    placeholder="Entry Fee (₹ 0 for free)"
                    value={pl.entryCost}
                    onChange={(e) => handleUpdatePlace(idx, 'entryCost', e.target.value)}
                    className="px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={pl.category}
                      onChange={(e) => handleUpdatePlace(idx, 'category', e.target.value)}
                      className="w-full px-2 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                    >
                      <option value="heritage">Heritage / Fort</option>
                      <option value="beach">Beach</option>
                      <option value="nature">Nature / Trek</option>
                      <option value="viewpoint">Viewpoint</option>
                      <option value="culture">Culture / Temple</option>
                    </select>
                    {visitedPlaces.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemovePlace(idx)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Key highlight or best timing to visit (e.g. Go at 5 PM for sunset)"
                  value={pl.highlight}
                  onChange={(e) => handleUpdatePlace(idx, 'highlight', e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-slate-300 bg-white"
                />
              </div>
            ))}
          </div>

          {/* Pro Tips & Warnings */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-800">Pro Tips & Things to Avoid</h3>

            <div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. Rent scooter at station for ₹350/day instead of ₹1200 taxi"
                  value={proTipInput}
                  onChange={(e) => setProTipInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTip();
                    }
                  }}
                  className="flex-1 px-3 py-1.5 text-xs rounded-md border border-slate-300"
                />
                <button
                  type="button"
                  onClick={handleAddTip}
                  className="px-3 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md hover:bg-emerald-100"
                >
                  Add Tip
                </button>
              </div>

              {proTips.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {proTips.map((tip, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-emerald-50 text-emerald-800 border border-emerald-200"
                    >
                      💡 {tip}
                      <button
                        type="button"
                        onClick={() => setProTips(proTips.filter((_, idx) => idx !== i))}
                        className="hover:text-red-500 ml-1"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. Avoid watersport touts at Calangute beach; book directly"
                  value={avoidInput}
                  onChange={(e) => setAvoidInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddAvoid();
                    }
                  }}
                  className="flex-1 px-3 py-1.5 text-xs rounded-md border border-slate-300"
                />
                <button
                  type="button"
                  onClick={handleAddAvoid}
                  className="px-3 py-1.5 text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 rounded-md hover:bg-amber-100"
                >
                  Add Warning
                </button>
              </div>

              {thingsToAvoid.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {thingsToAvoid.map((avoid, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-amber-50 text-amber-800 border border-amber-200"
                    >
                      ⚠️ {avoid}
                      <button
                        type="button"
                        onClick={() => setThingsToAvoid(thingsToAvoid.filter((_, idx) => idx !== i))}
                        className="hover:text-red-500 ml-1"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary gap-2"
            >
              {submitting ? 'Publishing...' : 'Publish Experience & Budget'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
