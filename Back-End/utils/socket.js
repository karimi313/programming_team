const Message = require('../models/Message');
const jwt = require('jsonwebtoken');
require('dotenv').config()
module.exports = (io) => {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication required'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // Join room
    socket.on('join-room', async (roomId) => {
      socket.rooms.forEach((room) => {
        if (room !== socket.id) socket.leave(room);
      });

      socket.join(roomId);
      socket.currentRoom = roomId;

      try {
        const messages = await Message.find({ room: roomId })
          .populate('sender', 'name email avatar')
          .sort({ createdAt: -1 })
          .limit(50);

        socket.emit('room-history', messages.reverse());
      } catch (error) {
        socket.emit('error', { message: 'Failed to load history' });
      }
    });

    // Leave room
    socket.on('leave-room', (roomId) => {
      socket.leave(roomId);
    });

    // Send message
    socket.on('send-message', async (data) => {
      try {
        const { room, content, type = 'text', fileUrl } = data;

        const message = await Message.create({
          room,
          sender: socket.userId,
          content,
          type,
          fileUrl,
        });

        const populated = await Message.findById(message._id).populate('sender', 'name email avatar');

        io.to(room).emit('new-message', populated);
      } catch (error) {
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing
    socket.on('typing', (data) => {
      socket.to(data.room).emit('user-typing', {
        userId: socket.userId,
        isTyping: data.isTyping,
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`🔌 Client disconnected: ${socket.id}`);
    });
  });
};