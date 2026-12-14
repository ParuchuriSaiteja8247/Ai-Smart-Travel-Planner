// src/controllers/experienceController.js
//
// Controller for community trip experience logs and real budget benchmarking.
// Compares a user's planned budget against actual expenses logged by experienced travelers.

import asyncHandler from 'express-async-handler';
import TripExperience from '../models/TripExperience.js';

// Starter curated seed data for instant realistic benchmarking
const INITIAL_CURATED_EXPERIENCES = [
  {
    title: '4 Days in North & South Goa: Hidden Cafes, Scooters & Beach Shacks',
    authorName: 'Rohan Sharma',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    destination: { city: 'Goa', state: 'Goa', country: 'India' },
    travelStyle: 'budget',
    durationDays: 4,
    groupSize: 2,
    monthVisited: 'November',
    season: 'peak',
    totalSpent: 16800,
    currency: 'INR',
    costBreakdown: {
      accommodation: 6400,
      food: 5200,
      transport: 2800,
      activities: 1400,
      shopping: 1000,
      misc: 0,
    },
    hotels: [
      {
        name: 'Zostel Goa (Anjuna)',
        costPerNight: 1600,
        rating: 4.8,
        area: 'Anjuna Beach Road',
        stayType: 'Hostel',
        review: 'Super clean private room, 5 mins walk to Curlies, awesome common room pool and lively vibes.',
      },
    ],
    restaurants: [
      {
        name: 'Vinayak Family Restaurant',
        avgCostPerMeal: 350,
        rating: 4.9,
        recommendedDish: 'Authentic Goan Fish Curry Thali & Prawn Rava Fry',
        vibe: 'Family Diner',
      },
      {
        name: "Artjuna Cafe & Garden",
        avgCostPerMeal: 450,
        rating: 4.7,
        recommendedDish: 'Avocado Tartine & Iced Cold Brew',
        vibe: 'Cafe',
      },
      {
        name: 'Fisherman’s Wharf',
        avgCostPerMeal: 600,
        rating: 4.6,
        recommendedDish: 'Butter Garlic Crab & Kokum Soda',
        vibe: 'Beach Shack',
      },
    ],
    visitedPlaces: [
      {
        name: 'Chapora Fort (Dil Chahta Hai point)',
        category: 'fort',
        entryCost: 0,
        rating: 4.7,
        highlight: 'Go at 5:00 PM for stunning golden-hour sunset overlooking Vagator beach.',
        timeSpentHours: 2,
      },
      {
        name: 'Ashwem & Morjim Clean Beaches',
        category: 'beach',
        entryCost: 0,
        rating: 4.9,
        highlight: 'Much quieter than Baga; clean sands, gentle waves and peaceful beach sunbeds.',
        timeSpentHours: 3,
      },
      {
        name: 'Fontainhas Latin Quarter',
        category: 'heritage',
        entryCost: 0,
        rating: 4.8,
        highlight: 'Colorful Portuguese colonial streets in Panjim. Perfect for early morning photography.',
        timeSpentHours: 2.5,
      },
    ],
    proTips: [
      'Rent a Honda Activa right outside Thivim or Karmali railway station for ₹350/day instead of taking ₹1,200 taxis.',
      'Always ask for local Goan bread (Poi) with your curries — costs only ₹10 and fills you up.',
      'Carry cash for beach shacks as card machine signals can be spotty.',
    ],
    thingsToAvoid: [
      'Avoid high-pressure watersport touts at Calangute beach; negotiate at quieter beaches like Benaulim or Morjim.',
      'Do not hire unregistered local cabs without fixing rate beforehand.',
    ],
    upvotes: 42,
  },
  {
    title: 'Goa Mid-Range Couple Getaway: Boutique Stays & Sunset Sailing',
    authorName: 'Priya & Kabir',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    destination: { city: 'Goa', state: 'Goa', country: 'India' },
    travelStyle: 'mid-range',
    durationDays: 4,
    groupSize: 2,
    monthVisited: 'December',
    season: 'peak',
    totalSpent: 26500,
    currency: 'INR',
    costBreakdown: {
      accommodation: 13000,
      food: 7200,
      transport: 3500,
      activities: 2300,
      shopping: 500,
      misc: 0,
    },
    hotels: [
      {
        name: 'Marbela Beach Resort / Morjim Boutique Villa',
        costPerNight: 3250,
        rating: 4.6,
        area: 'Morjim',
        stayType: 'Boutique Hotel',
        review: 'Right on the beach, excellent sea breeze, lovely private patio with lush tropical plants.',
      },
    ],
    restaurants: [
      {
        name: 'Thalassa Greek Taverna (Siolim)',
        avgCostPerMeal: 1200,
        rating: 4.7,
        recommendedDish: 'Greek Salad, Grilled Calamari & Baklava',
        vibe: 'Rooftop Lounge',
      },
      {
        name: 'Gunpowder (Assagao)',
        avgCostPerMeal: 650,
        rating: 4.8,
        recommendedDish: 'Kerala Beef Fry (or Mushroom Curry) & Appams',
        vibe: 'Cafe',
      },
    ],
    visitedPlaces: [
      {
        name: 'Aguada Fort & Old Lighthouse',
        category: 'fort',
        entryCost: 50,
        rating: 4.5,
        highlight: 'Great panoramic Arabian sea views; go early around 9:30 AM to beat tour buses.',
        timeSpentHours: 2,
      },
      {
        name: 'Mandovi River Sunset Catamaran',
        category: 'adventure',
        entryCost: 1100,
        rating: 4.6,
        highlight: 'Relaxing 1.5 hour cruise with dolphin spotting and acoustic guitar live music.',
        timeSpentHours: 2,
      },
    ],
    proTips: [
      'Book Thalassa at least 4 days in advance if you want a front-row river view table for sunset.',
      'South Goa is 1.5 hours away, rent a self-drive car if you plan to visit Palolem or Cabo de Rama.',
    ],
    thingsToAvoid: [
      'Avoid loud casino boats on weekends unless you genuinely enjoy crowded club parties.',
    ],
    upvotes: 29,
  },
  {
    title: '5 Days in Manali & Solang: Backpacker Trekking, Cafes & Local Homestay',
    authorName: 'Arjun Verma',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    destination: { city: 'Manali', state: 'Himachal Pradesh', country: 'India' },
    travelStyle: 'budget',
    durationDays: 5,
    groupSize: 1,
    monthVisited: 'October',
    season: 'shoulder',
    totalSpent: 14200,
    currency: 'INR',
    costBreakdown: {
      accommodation: 4500,
      food: 4200,
      transport: 3100,
      activities: 1800,
      shopping: 600,
      misc: 0,
    },
    hotels: [
      {
        name: 'The Whispering Pines Homestay (Old Manali)',
        costPerNight: 900,
        rating: 4.8,
        area: 'Old Manali',
        stayType: 'Homestay',
        review: 'Apple orchard right outside window, wooden Himalayan architecture, super hospitable uncle & aunty.',
      },
    ],
    restaurants: [
      {
        name: 'Cafe 1947',
        avgCostPerMeal: 450,
        rating: 4.8,
        recommendedDish: 'Woodfired Trout Pizza and Lemon Ginger Honey tea by the Manalsu river',
        vibe: 'Cafe',
      },
      {
        name: 'Lazy Dog Lounge',
        avgCostPerMeal: 500,
        rating: 4.6,
        recommendedDish: 'Himachali Siddu & Pasta',
        vibe: 'Rooftop Lounge',
      },
    ],
    visitedPlaces: [
      {
        name: 'Jogini Waterfall Trek',
        category: 'nature',
        entryCost: 0,
        rating: 4.9,
        highlight: 'Starts from Vashisht village. 1.5 hour hike through pine forests to reach multi-tiered cascading falls.',
        timeSpentHours: 4,
      },
      {
        name: 'Atal Tunnel & Sissu Valley',
        category: 'adventure',
        entryCost: 400,
        rating: 4.9,
        highlight: 'Crossing into Lahaul valley transforms the scenery from green forests into dramatic rugged mountains.',
        timeSpentHours: 5,
      },
    ],
    proTips: [
      'Stay in Old Manali instead of Mall Road — it is significantly calmer, greener, and full of cozy backpacker cafes.',
      'Start the Jogini trek early morning so you reach the waterfall when nobody is there.',
    ],
    thingsToAvoid: [
      'Do not hire heavy snow suits in lower Manali shops for ₹500 if you are only doing sight-seeing; normal winter jackets are enough.',
    ],
    upvotes: 38,
  },
  {
    title: '3 Days Royal Heritage in Jaipur: Palaces, Rawat Kachori & Havelis',
    authorName: 'Sneha Patel',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    destination: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    travelStyle: 'mid-range',
    durationDays: 3,
    groupSize: 2,
    monthVisited: 'January',
    season: 'peak',
    totalSpent: 18200,
    currency: 'INR',
    costBreakdown: {
      accommodation: 7800,
      food: 4600,
      transport: 2400,
      activities: 2600,
      shopping: 800,
      misc: 0,
    },
    hotels: [
      {
        name: 'Umaid Bhawan Heritage House Hotel',
        costPerNight: 2600,
        rating: 4.7,
        area: 'Bani Park',
        stayType: 'Boutique Hotel',
        review: 'Stunning Rajasthani frescoes, rooftop pool, and peaceful residential neighborhood.',
      },
    ],
    restaurants: [
      {
        name: 'Rawat Mishthan Bhandar',
        avgCostPerMeal: 150,
        rating: 4.9,
        recommendedDish: 'Famous Pyaaz Kachori & Mawa Kachori',
        vibe: 'Local Street Food',
      },
      {
        name: 'The Peacock Rooftop Restaurant',
        avgCostPerMeal: 450,
        rating: 4.8,
        recommendedDish: 'Laal Maas & Butter Garlic Naan with live classical music',
        vibe: 'Rooftop Lounge',
      },
    ],
    visitedPlaces: [
      {
        name: 'Amer Fort & Sheesh Mahal',
        category: 'fort',
        entryCost: 100,
        rating: 4.9,
        highlight: 'Magnificent mirror palace. Take the shared e-rickshaw up the cobbled ramp.',
        timeSpentHours: 3.5,
      },
      {
        name: 'Hawa Mahal & Wind View Cafe',
        category: 'heritage',
        entryCost: 50,
        rating: 4.7,
        highlight: 'Sit on the terrace cafe directly opposite Hawa Mahal for the best photo angle.',
        timeSpentHours: 1.5,
      },
      {
        name: 'Nahargarh Fort Sunset Point',
        category: 'viewpoint',
        entryCost: 50,
        rating: 4.8,
        highlight: 'Best vantage point to see the entire Pink City illuminate as dusk falls.',
        timeSpentHours: 2.5,
      },
    ],
    proTips: [
      'Buy the Composite Monument Ticket (₹100 for Indian / ₹400 for foreign) covering Amer Fort, Hawa Mahal, Jantar Mantar, Nahargarh, and Albert Hall — saves 40%!',
      'Use Uber or Ola Auto instead of haggling on the street outside Amer Fort.',
    ],
    thingsToAvoid: [
      'Avoid shopping at jewelry shops recommended by local guides; they charge huge tourist markups.',
    ],
    upvotes: 35,
  },
];

/**
 * Helper to ensure seed data is present in database
 */
async function ensureSeedData() {
  const count = await TripExperience.countDocuments();
  if (count === 0) {
    await TripExperience.insertMany(INITIAL_CURATED_EXPERIENCES);
  }
}

/**
 * @route   GET /api/experiences
 * @access  Public
 * @query   city, travelStyle, minDays, maxDays, search, sort, page, limit
 */
export const getExperiences = asyncHandler(async (req, res) => {
  await ensureSeedData();

  const {
    city,
    travelStyle,
    minDays,
    maxDays,
    search,
    sort = 'upvotes',
    page = 1,
    limit = 12,
  } = req.query;

  const query = {};

  if (city) {
    query['destination.city'] = { $regex: new RegExp(city.trim(), 'i') };
  }

  if (travelStyle && travelStyle !== 'all') {
    query.travelStyle = travelStyle;
  }

  if (minDays || maxDays) {
    query.durationDays = {};
    if (minDays) query.durationDays.$gte = Number(minDays);
    if (maxDays) query.durationDays.$lte = Number(maxDays);
  }

  if (search) {
    const s = search.trim();
    query.$or = [
      { title: { $regex: s, $options: 'i' } },
      { 'destination.city': { $regex: s, $options: 'i' } },
      { 'visitedPlaces.name': { $regex: s, $options: 'i' } },
      { 'hotels.name': { $regex: s, $options: 'i' } },
      { 'restaurants.name': { $regex: s, $options: 'i' } },
    ];
  }

  let sortOption = { upvotes: -1, createdAt: -1 };
  if (sort === 'latest') sortOption = { createdAt: -1 };
  if (sort === 'budgetLow') sortOption = { totalSpent: 1 };
  if (sort === 'budgetHigh') sortOption = { totalSpent: -1 };

  const pageNum = Math.max(1, parseInt(page, 10));
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10)));
  const skip = (pageNum - 1) * limitNum;

  const [experiences, total] = await Promise.all([
    TripExperience.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .lean(),
    TripExperience.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    experiences,
  });
});

/**
 * @route   POST /api/experiences/benchmark
 * @access  Public
 * @body    { city, durationDays, travelStyle, plannedBudget, breakdown? }
 *
 * Compares user's planned budget against actual experienced traveler spending
 * for that destination, returns feasibility score, category benchmarks,
 * tested hotel and restaurant choices, and matching community logs.
 */
export const getBenchmark = asyncHandler(async (req, res) => {
  await ensureSeedData();

  const {
    city = 'Goa',
    durationDays = 4,
    travelStyle = 'mid-range',
    plannedBudget = 20000,
    plannedBreakdown = {},
  } = req.body;

  const days = Math.max(1, Number(durationDays) || 1);
  const userBudget = Math.max(0, Number(plannedBudget) || 0);

  // Search experiences matching destination (case-insensitive)
  let matched = await TripExperience.find({
    'destination.city': { $regex: new RegExp(city.trim(), 'i') },
  }).lean();

  // If no direct city match, fall back to all experiences to provide reasonable guidance
  const isFallback = matched.length === 0;
  if (isFallback) {
    matched = await TripExperience.find({}).lean();
  }

  // Calculate normalized daily actual spend
  let totalLogs = matched.length;
  let sumTotalSpentNorm = 0;
  let sumAccommodationNorm = 0;
  let sumFoodNorm = 0;
  let sumTransportNorm = 0;
  let sumActivitiesNorm = 0;
  let sumShoppingNorm = 0;

  const allHotels = [];
  const allRestaurants = [];
  const allPlaces = [];

  matched.forEach((exp) => {
    const expDays = Math.max(1, exp.durationDays || 1);
    // Scale expenses to match the user's intended trip duration
    const dayRatio = days / expDays;

    sumTotalSpentNorm += exp.totalSpent * dayRatio;
    sumAccommodationNorm += (exp.costBreakdown?.accommodation || 0) * dayRatio;
    sumFoodNorm += (exp.costBreakdown?.food || 0) * dayRatio;
    sumTransportNorm += (exp.costBreakdown?.transport || 0) * dayRatio;
    sumActivitiesNorm += (exp.costBreakdown?.activities || 0) * dayRatio;
    sumShoppingNorm += (exp.costBreakdown?.shopping || 0) * dayRatio;

    if (Array.isArray(exp.hotels)) allHotels.push(...exp.hotels);
    if (Array.isArray(exp.restaurants)) allRestaurants.push(...exp.restaurants);
    if (Array.isArray(exp.visitedPlaces)) allPlaces.push(...exp.visitedPlaces);
  });

  const avgSpentForDays = Math.round(sumTotalSpentNorm / totalLogs);
  const avgAccommodation = Math.round(sumAccommodationNorm / totalLogs);
  const avgFood = Math.round(sumFoodNorm / totalLogs);
  const avgTransport = Math.round(sumTransportNorm / totalLogs);
  const avgActivities = Math.round(sumActivitiesNorm / totalLogs);
  const avgShopping = Math.round(sumShoppingNorm / totalLogs);

  // Compute feasibility
  const budgetRatio = avgSpentForDays > 0 ? userBudget / avgSpentForDays : 1;
  let feasibilityScore = Math.min(100, Math.round(budgetRatio * 100));
  let feasibilityStatus = 'Realistic / Well-Balanced';
  let feasibilityColor = 'emerald';
  let summaryMessage = `Your planned budget of ₹${userBudget.toLocaleString('en-IN')} aligns nicely with real traveler averages for ${days} days in ${city}.`;

  if (budgetRatio >= 1.25) {
    feasibilityStatus = 'Comfortable / Premium Buffer';
    feasibilityColor = 'indigo';
    summaryMessage = `You have ample budget (₹${userBudget.toLocaleString('en-IN')}) for ${days} days in ${city}. You can enjoy upscale dining and premium boutique stays.`;
  } else if (budgetRatio < 0.75) {
    feasibilityStatus = 'Tight / High Risk';
    feasibilityColor = 'amber';
    summaryMessage = `Your budget is ₹${(avgSpentForDays - userBudget).toLocaleString('en-IN')} lower than experienced traveler averages for ${days} days. Stays or local travel will need budget cuts.`;
  } else if (budgetRatio < 0.88) {
    feasibilityStatus = 'Lean / Backpacker Tight';
    feasibilityColor = 'amber';
    summaryMessage = `Budget is on the leaner side. Feasible if you stick to hostels, scooters, and local eateries.`;
  }

  // Category comparison & insights
  const categories = [
    {
      id: 'accommodation',
      name: 'Hotels & Stays',
      planned: plannedBreakdown.accommodation || Math.round(userBudget * 0.45),
      experiencedAvg: avgAccommodation,
      icon: 'Hotel',
    },
    {
      id: 'food',
      name: 'Food & Dining',
      planned: plannedBreakdown.food || Math.round(userBudget * 0.28),
      experiencedAvg: avgFood,
      icon: 'Utensils',
    },
    {
      id: 'transport',
      name: 'Local Transport',
      planned: plannedBreakdown.transport || Math.round(userBudget * 0.15),
      experiencedAvg: avgTransport,
      icon: 'Car',
    },
    {
      id: 'activities',
      name: 'Activities & Sightseeing',
      planned: plannedBreakdown.activities || Math.round(userBudget * 0.12),
      experiencedAvg: avgActivities,
      icon: 'Compass',
    },
  ];

  // Specific smart tips based on user's delta
  const insights = [];
  categories.forEach((cat) => {
    const diff = cat.planned - cat.experiencedAvg;
    if (diff < -1500) {
      insights.push({
        type: 'warning',
        text: `Your ${cat.name} budget (₹${cat.planned.toLocaleString('en-IN')}) is ₹${Math.abs(diff).toLocaleString('en-IN')} below what past travelers spent. Consider adjusting to ₹${cat.experiencedAvg.toLocaleString('en-IN')}.`,
      });
    } else if (diff > 2500) {
      insights.push({
        type: 'tip',
        text: `You have plenty of room in ${cat.name} (₹${diff.toLocaleString('en-IN')} above average). You could allocate some to better stay locations or activities.`,
      });
    }
  });

  if (insights.length === 0) {
    insights.push({
      type: 'tip',
      text: `Your category allocations match historical traveler patterns closely. A 10% emergency buffer is recommended.`,
    });
  }

  // Deduplicate and rank tested hotels, restaurants, places
  const uniqueHotels = Array.from(new Map(allHotels.map((h) => [h.name, h])).values()).slice(0, 4);
  const uniqueRestaurants = Array.from(new Map(allRestaurants.map((r) => [r.name, r])).values()).slice(0, 4);
  const uniquePlaces = Array.from(new Map(allPlaces.map((p) => [p.name, p])).values()).slice(0, 5);

  // Top 3 matching trips
  const matchingTrips = matched.slice(0, 3);

  res.status(200).json({
    success: true,
    benchmark: {
      destination: city,
      durationDays: days,
      userBudget,
      experiencedAvgBudget: avgSpentForDays,
      variance: userBudget - avgSpentForDays,
      feasibilityScore,
      feasibilityStatus,
      feasibilityColor,
      summaryMessage,
      logsAnalyzedCount: totalLogs,
      categories,
      insights,
      testedHotels: uniqueHotels,
      testedRestaurants: uniqueRestaurants,
      testedPlaces: uniquePlaces,
      matchingTrips,
      isGeneralBenchmark: isFallback,
    },
  });
});

/**
 * @route   GET /api/experiences/:id
 * @access  Public
 */
export const getExperienceById = asyncHandler(async (req, res) => {
  const experience = await TripExperience.findById(req.params.id)
    .populate('author', 'name avatarUrl')
    .lean();

  if (!experience) {
    res.status(404);
    throw new Error('Trip experience not found');
  }

  res.status(200).json({
    success: true,
    experience,
  });
});

/**
 * @route   POST /api/experiences
 * @access  Private
 */
export const createExperience = asyncHandler(async (req, res) => {
  const {
    title,
    destination,
    travelStyle,
    durationDays,
    groupSize,
    monthVisited,
    season,
    totalSpent,
    currency,
    costBreakdown,
    hotels,
    restaurants,
    visitedPlaces,
    proTips,
    thingsToAvoid,
  } = req.body;

  if (!title || !destination?.city || !totalSpent || !durationDays) {
    res.status(400);
    throw new Error('Title, destination city, duration days, and total spent are required');
  }

  const experience = await TripExperience.create({
    author: req.user._id,
    authorName: req.user.name || 'Community Traveler',
    authorAvatar: req.user.avatarUrl || null,
    title,
    destination,
    travelStyle: travelStyle || 'mid-range',
    durationDays: Number(durationDays),
    groupSize: Number(groupSize) || 1,
    monthVisited: monthVisited || 'Recent',
    season: season || 'peak',
    totalSpent: Number(totalSpent),
    currency: currency || 'INR',
    costBreakdown: costBreakdown || {},
    hotels: Array.isArray(hotels) ? hotels : [],
    restaurants: Array.isArray(restaurants) ? restaurants : [],
    visitedPlaces: Array.isArray(visitedPlaces) ? visitedPlaces : [],
    proTips: Array.isArray(proTips) ? proTips : [],
    thingsToAvoid: Array.isArray(thingsToAvoid) ? thingsToAvoid : [],
    upvotes: 0,
    isVerified: true,
  });

  res.status(201).json({
    success: true,
    experience,
    message: 'Your trip experience and budget have been shared successfully!',
  });
});

/**
 * @route   POST /api/experiences/:id/upvote
 * @access  Private
 */
export const upvoteExperience = asyncHandler(async (req, res) => {
  const experience = await TripExperience.findById(req.params.id);

  if (!experience) {
    res.status(404);
    throw new Error('Trip experience not found');
  }

  const userId = req.user._id;
  const alreadyUpvoted = experience.upvotedBy?.some((id) => id.toString() === userId.toString());

  if (alreadyUpvoted) {
    // Remove upvote
    experience.upvotedBy = experience.upvotedBy.filter((id) => id.toString() !== userId.toString());
    experience.upvotes = Math.max(0, experience.upvotes - 1);
  } else {
    // Add upvote
    experience.upvotedBy.push(userId);
    experience.upvotes += 1;
  }

  await experience.save();

  res.status(200).json({
    success: true,
    upvotes: experience.upvotes,
    hasUpvoted: !alreadyUpvoted,
  });
});
