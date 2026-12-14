// src/middleware/auth.js
//
// Route protection middleware.
//   - `protect`   : requires a valid JWT (from Authorization header OR cookie),
//                   attaches the authenticated user to req.user.
//   - `authorize` : restricts a route to specific roles, e.g. authorize('admin').
//
// These are infrastructure-only in Phase 1 — actual login/register routes
// that issue tokens are built in Phase 2, but this middleware is what every
// protected route (dashboard, bookings, admin, etc.) will depend on.

import asyncHandler from 'express-async-handler';
import { verifyToken } from '../utils/token.js';
import User from '../models/User.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized — no token provided');
  }

  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id);

    if (!user || !user.isActive) {
      res.status(401);
      throw new Error('Not authorized — user no longer exists or is inactive');
    }

    req.user = user;
    next();
  } catch (err) {
    res.status(401);
    throw new Error('Not authorized — invalid or expired token');
  }
});

/**
 * Restrict a route to one or more roles.
 * Usage: router.get('/admin/stats', protect, authorize('admin'), handler)
 */
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403);
      throw new Error(`Access denied — requires role: ${allowedRoles.join(' or ')}`);
    }
    next();
  };
}
