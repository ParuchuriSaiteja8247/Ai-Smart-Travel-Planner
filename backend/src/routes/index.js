// src/routes/index.js
//
// Central route mounting point. As phases progress, new route modules
// (authRoutes, tripRoutes, hotelRoutes, adminRoutes, ...) get imported
// and mounted here — controllers/other files never need to know about
// the top-level app structure.

import express from 'express';
import healthRoutes from './healthRoutes.js';
import authRoutes from './authRoutes.js';
import experienceRoutes from './experienceRoutes.js';

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/experiences', experienceRoutes);
// Phase 3: router.use('/maps', mapsRoutes);
// Phase 4: router.use('/travel', travelRoutes);
// Phase 5: router.use('/hotels', hotelRoutes);
// Phase 6: router.use('/places', placesRoutes);
// Phase 7: router.use('/recommendations', recommendationRoutes);
// Phase 8: router.use('/trips', tripRoutes);
// Phase 9: router.use('/admin', adminRoutes);

export default router;
