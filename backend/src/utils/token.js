// src/utils/token.js
//
// JWT helpers. Kept isolated so Phase 2 auth controllers just call
// `generateToken(user._id)` — no jwt.sign() calls scattered in controllers.

import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Generate a signed JWT for a given user id.
 * @param {string} userId
 * @returns {string} signed JWT
 */
export function generateToken(userId) {
  return jwt.sign({ id: userId }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

/**
 * Verify a JWT and return its decoded payload.
 * Throws if invalid/expired — caller (auth middleware) handles the error.
 * @param {string} token
 */
export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret);
}

/**
 * Standard cookie options for storing the JWT as an httpOnly cookie.
 * Used by auth controllers in Phase 2.
 */
export function getTokenCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.isProduction ? 'none' : 'lax',
    maxAge: env.jwtCookieExpiresDays * 24 * 60 * 60 * 1000,
  };
}
