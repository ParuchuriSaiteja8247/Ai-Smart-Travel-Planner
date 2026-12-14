// src/server.js
//
// Entry point. Boots the DB connection, then starts the HTTP server with
// Socket.io attached. Kept minimal — all app logic lives in app.js.

import http from 'http';
import { Server } from 'socket.io';

import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { initSockets } from './sockets/index.js';

async function start() {
  await connectDB();

  const server = http.createServer(app);

  const io = new Server(server, {
    cors: {
      origin: env.clientUrl,
      credentials: true,
    },
  });

  initSockets(io);

  // Make io accessible in controllers via req.app.get('io') if needed later
  app.set('io', io);

  server.listen(env.port, () => {
    console.log(`🚀 Server running in ${env.nodeEnv} mode on port ${env.port}`);
    console.log(`   Health check: http://localhost:${env.port}/api/health`);
  });

  // Graceful shutdown
  const shutdown = (signal) => {
    console.log(`\n${signal} received. Shutting down gracefully...`);
    server.close(() => {
      console.log('HTTP server closed.');
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    server.close(() => process.exit(1));
  });
}

start();
