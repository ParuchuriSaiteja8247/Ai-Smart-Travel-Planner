// src/config/db.js
//
// MongoDB connection using Mongoose. Exposes a single `connectDB()` call
// used once at server boot. Handles graceful logging and process exit
// on failure so bad DB config never fails silently.

import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDB() {
  try {
    mongoose.set('strictQuery', true);

    const conn = await mongoose.connect(env.mongoUri, {
      // Modern Mongoose (v8) no longer needs useNewUrlParser / useUnifiedTopology,
      // they're defaults now — kept out intentionally to avoid deprecation warnings.
    });

    console.log(`✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });

    return conn;
  } catch (error) {
    console.error(`❌ Failed to connect to MongoDB: ${error.message}`);
    process.exit(1);
  }
}

export async function disconnectDB() {
  await mongoose.disconnect();
}

export default connectDB;
