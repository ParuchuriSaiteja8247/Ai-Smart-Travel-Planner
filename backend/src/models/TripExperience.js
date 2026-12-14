// src/models/TripExperience.js
//
// Mongoose schema for traveler trip experience logs.
// Allows travelers who completed a trip to share real budgets, tested hotels,
// restaurants, and visited places so other users can benchmark their budgets.

import mongoose from 'mongoose';

const visitedPlaceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: ['beach', 'fort', 'heritage', 'nature', 'cafe', 'adventure', 'culture', 'viewpoint', 'market', 'other'],
    default: 'heritage',
  },
  entryCost: { type: Number, default: 0, min: 0 },
  rating: { type: Number, min: 1, max: 5, default: 4 },
  highlight: { type: String, trim: true },
  timeSpentHours: { type: Number, default: 2 },
});

const hotelReviewSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  costPerNight: { type: Number, required: true, min: 0 },
  rating: { type: Number, min: 1, max: 5, default: 4 },
  area: { type: String, trim: true },
  stayType: {
    type: String,
    enum: ['Hostel', 'Homestay', 'Boutique Hotel', 'Resort', 'Budget Hotel', 'Villa', 'Other'],
    default: 'Boutique Hotel',
  },
  review: { type: String, trim: true },
});

const restaurantReviewSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  avgCostPerMeal: { type: Number, required: true, min: 0 },
  rating: { type: Number, min: 1, max: 5, default: 4 },
  recommendedDish: { type: String, trim: true },
  vibe: {
    type: String,
    enum: ['Beach Shack', 'Cafe', 'Local Street Food', 'Fine Dining', 'Family Diner', 'Rooftop Lounge'],
    default: 'Cafe',
  },
});

const tripExperienceSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    authorName: {
      type: String,
      required: true,
      default: 'Experienced Traveler',
    },
    authorAvatar: {
      type: String,
      default: null,
    },
    title: {
      type: String,
      required: [true, 'Trip title is required'],
      trim: true,
      maxlength: 140,
    },
    destination: {
      city: { type: String, required: true, trim: true, index: true },
      state: { type: String, trim: true, default: '' },
      country: { type: String, trim: true, default: 'India' },
    },
    travelStyle: {
      type: String,
      enum: ['budget', 'mid-range', 'luxury', 'backpacker', 'family', 'couple', 'solo'],
      default: 'mid-range',
      index: true,
    },
    durationDays: {
      type: Number,
      required: true,
      min: 1,
      max: 60,
    },
    groupSize: {
      type: Number,
      default: 1,
      min: 1,
    },
    monthVisited: {
      type: String,
      default: 'Recent',
    },
    season: {
      type: String,
      enum: ['peak', 'shoulder', 'off-season'],
      default: 'peak',
    },
    totalSpent: {
      type: Number,
      required: [true, 'Total spent amount is required'],
      min: 0,
    },
    currency: {
      type: String,
      default: 'INR',
    },
    costBreakdown: {
      accommodation: { type: Number, default: 0, min: 0 },
      food: { type: Number, default: 0, min: 0 },
      transport: { type: Number, default: 0, min: 0 },
      activities: { type: Number, default: 0, min: 0 },
      shopping: { type: Number, default: 0, min: 0 },
      misc: { type: Number, default: 0, min: 0 },
    },
    hotels: [hotelReviewSchema],
    restaurants: [restaurantReviewSchema],
    visitedPlaces: [visitedPlaceSchema],
    proTips: [{ type: String, trim: true }],
    thingsToAvoid: [{ type: String, trim: true }],
    upvotes: {
      type: Number,
      default: 0,
    },
    upvotedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    isVerified: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

tripExperienceSchema.index({ 'destination.city': 1, travelStyle: 1 });
tripExperienceSchema.index({ totalSpent: 1 });

const TripExperience = mongoose.model('TripExperience', tripExperienceSchema);

export default TripExperience;
