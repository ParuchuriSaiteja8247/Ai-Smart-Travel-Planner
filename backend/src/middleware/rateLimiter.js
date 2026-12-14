// src/middleware/rateLimiter.js
//
// Basic global rate limiter to protect the API from abuse.
// A stricter limiter for auth routes (login/register) will be added in Phase 2
// to slow down brute-force attempts specifically.

import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

export const globalLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  max: env.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
});

export default globalLimiter;
