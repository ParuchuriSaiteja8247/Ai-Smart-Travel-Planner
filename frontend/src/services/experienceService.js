// src/services/experienceService.js
//
// Client service for fetching community trip logs, real budget benchmarks,
// and publishing new traveler experiences.

import api from '../config/api.js';

export const experienceService = {
  /**
   * Get filtered community trip experiences
   */
  async getExperiences(params = {}) {
    const res = await api.get('/experiences', { params });
    return res.data;
  },

  /**
   * Run real budget benchmark comparison
   */
  async getBenchmark({ city, durationDays, travelStyle, plannedBudget, plannedBreakdown }) {
    const res = await api.post('/experiences/benchmark', {
      city,
      durationDays: Number(durationDays),
      travelStyle,
      plannedBudget: Number(plannedBudget),
      plannedBreakdown,
    });
    return res.data;
  },

  /**
   * Get single trip experience details
   */
  async getExperienceById(id) {
    const res = await api.get(`/experiences/${id}`);
    return res.data;
  },

  /**
   * Share / publish a completed trip experience
   */
  async createExperience(experienceData) {
    const res = await api.post('/experiences', experienceData);
    return res.data;
  },

  /**
   * Upvote a community trip experience
   */
  async upvoteExperience(id) {
    const res = await api.post(`/experiences/${id}/upvote`);
    return res.data;
  },
};

export default experienceService;
