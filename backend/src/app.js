// src/app.js
//
// Express application setup. Separated from server.js so the app instance
// can be imported directly in tests (supertest) without binding a port.

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';

import { env } from './config/env.js';
import apiRouter from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { globalLimiter } from './middleware/rateLimiter.js';

const app = express();

// --- Security & core middleware ---
app.use(helmet());
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// --- Logging ---
if (!env.isProduction) {
  app.use(morgan('dev'));
}

// --- Rate limiting (applied globally; auth routes get a stricter one in Phase 2) ---
app.use('/api', globalLimiter);

// --- Routes ---
app.use('/api', apiRouter);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'AI Smart Travel Planner API is running',
    docs: '/api/health',
  });
});

// --- Error handling (must be last) ---
app.use(notFound);
app.use(errorHandler);

export default app;
