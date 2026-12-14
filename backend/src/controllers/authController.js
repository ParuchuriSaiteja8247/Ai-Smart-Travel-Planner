// src/controllers/authController.js
//
// All auth business logic. Every handler is wrapped in express-async-handler
// (imported here) so thrown errors are forwarded to the central errorHandler
// instead of needing try/catch in every function.

import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import { generateToken, getTokenCookieOptions } from '../utils/token.js';

/**
 * @route   POST /api/auth/register
 * @access  Public
 * @body    { name, email, phone, password }
 */
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(409);
    throw new Error('An account with this email already exists');
  }

  // Password hashing happens automatically in the User model's pre-save hook.
  const user = await User.create({ name, email, phone, password });

  const token = generateToken(user._id);

  res.cookie('token', token, getTokenCookieOptions());

  res.status(201).json({
    success: true,
    token,
    user: user.toSafeJSON(),
  });
});

/**
 * @route   POST /api/auth/login
 * @access  Public
 * @body    { email, password }
 */
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Password has `select: false` on the schema, so it must be explicitly requested.
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  if (!user.isActive) {
    res.status(403);
    throw new Error('This account has been deactivated');
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  const token = generateToken(user._id);

  res.cookie('token', token, getTokenCookieOptions());

  res.status(200).json({
    success: true,
    token,
    user: user.toSafeJSON(),
  });
});

/**
 * @route   POST /api/auth/logout
 * @access  Private
 *
 * Since JWTs are stateless, "logout" means clearing the auth cookie.
 * The frontend is also responsible for discarding any token it has
 * in localStorage (see AuthContext.logout()).
 */
export const logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: getTokenCookieOptions().secure,
    sameSite: getTokenCookieOptions().sameSite,
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

/**
 * @route   GET /api/auth/profile
 * @access  Private
 *
 * req.user is attached by the `protect` middleware.
 */
export const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user.toSafeJSON(),
  });
});

/**
 * @route   PUT /api/auth/profile
 * @access  Private
 * @body    { name?, phone?, avatarUrl? }
 *
 * Deliberately whitelists updatable fields — never trusts req.body wholesale,
 * so a client can't sneak in { role: 'admin' } or { password: '...' }.
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, avatarUrl } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (name !== undefined) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;

  await user.save();

  res.status(200).json({
    success: true,
    user: user.toSafeJSON(),
  });
});
