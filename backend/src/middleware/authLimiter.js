// src/middleware/authLimiter.js
//
// Auth routes get a tighter limiter than the global one — login/register
// are the classic brute-force / credential-stuffing targets.

import rateLimit from 'express-rate-limit';

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 attempts per window per IP across register+login
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many auth attempts. Please try again in a few minutes.',
  },
});

export default authLimiter;
