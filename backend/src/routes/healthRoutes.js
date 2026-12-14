// src/routes/healthRoutes.js
//
// Simple health check endpoint — useful for uptime monitors, load balancers,
// and confirming the DB connection is alive.

import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

router.get('/', (req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];

  res.status(200).json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: dbStates[mongoose.connection.readyState] || 'unknown',
  });
});

export default router;
