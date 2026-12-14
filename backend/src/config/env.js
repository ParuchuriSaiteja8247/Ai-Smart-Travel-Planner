// src/config/env.js
//
// Centralized environment configuration.
// Every other file should import `env` from here instead of reading
// process.env directly — this keeps config in one auditable place and
// fails fast at boot if something critical is missing.

import dotenv from 'dotenv';

dotenv.config();

const required = ['MONGO_URI', 'JWT_SECRET'];

function assertRequiredVars() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    // Fail fast and loud rather than limping along with undefined secrets.
    console.error(
      `❌ Missing required environment variables: ${missing.join(', ')}\n` +
        'Copy backend/.env.example to backend/.env and fill in the values.'
    );
    process.exit(1);
  }
}

assertRequiredVars();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: parseInt(process.env.PORT || '5000', 10),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',

  mongoUri: process.env.MONGO_URI,

  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  jwtCookieExpiresDays: parseInt(process.env.JWT_COOKIE_EXPIRES_DAYS || '7', 10),
  bcryptSaltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10),

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '200', 10),
  },

  googleMapsServerKey: process.env.GOOGLE_MAPS_SERVER_KEY || '',

  thirdParty: {
    aviationStackKey: process.env.AVIATIONSTACK_API_KEY || '',
    openWeatherKey: process.env.OPENWEATHER_API_KEY || '',
    amadeusClientId: process.env.AMADEUS_CLIENT_ID || '',
    amadeusClientSecret: process.env.AMADEUS_CLIENT_SECRET || '',
    skyscannerKey: process.env.SKYSCANNER_API_KEY || '',
    razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
    razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  },
};

export default env;
