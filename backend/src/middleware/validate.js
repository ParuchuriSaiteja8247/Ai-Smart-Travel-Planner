// src/middleware/validate.js
//
// Runs after an express-validator validation chain and turns any
// accumulated errors into a single clean 400 response. Controllers stay
// focused on business logic instead of manually checking validationResult().

import { validationResult } from 'express-validator';

export function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    // Flatten to { field: message } pairs — easier for the frontend to map to inputs.
    const formatted = errors.array().reduce((acc, err) => {
      acc[err.path] = err.msg;
      return acc;
    }, {});
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: formatted,
    });
  }
  next();
}

export default validate;
