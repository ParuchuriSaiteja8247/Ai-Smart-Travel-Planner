// src/routes/experienceRoutes.js
//
// Endpoints for community trip logs, budget benchmarking, and experience sharing.

import express from 'express';
import {
  getExperiences,
  getBenchmark,
  getExperienceById,
  createExperience,
  upvoteExperience,
} from '../controllers/experienceController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getExperiences);
router.post('/benchmark', getBenchmark);
router.get('/:id', getExperienceById);

// Protected routes (require user login)
router.post('/', protect, createExperience);
router.post('/:id/upvote', protect, upvoteExperience);

export default router;
