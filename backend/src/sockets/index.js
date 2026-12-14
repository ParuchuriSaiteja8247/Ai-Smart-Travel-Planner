// src/sockets/index.js
//
// Socket.io initialization. Real event handlers (train/flight delay pushes,
// live location tracking, price-drop alerts) get added starting Phase 8
// ("Live Notifications"). Phase 1 just wires up the connection lifecycle
// and a per-user room so targeted emits work later:
//   io.to(`user:${userId}`).emit('notification', {...})

export function initSockets(io) {
  io.on('connection', (socket) => {
    console.log(`🔌 Socket connected: ${socket.id}`);

    // Client should emit this right after connecting, once authenticated,
    // so the server can target notifications at this specific user.
    socket.on('join', (userId) => {
      if (userId) {
        socket.join(`user:${userId}`);
      }
    });

    socket.on('disconnect', () => {
      console.log(`🔌 Socket disconnected: ${socket.id}`);
    });
  });
}

export default initSockets;
