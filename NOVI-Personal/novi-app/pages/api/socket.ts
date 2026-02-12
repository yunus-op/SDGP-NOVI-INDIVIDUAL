// pages/api/socket.ts
import { Server } from 'socket.io';

export default function SocketHandler(req, res) {
  if (!res.socket.server.io) {
    const io = new Server(res.socket.server);
    res.socket.server.io = io;

    io.on('connection', (socket) => {
      // When teacher clicks 'Release'
      socket.on('release-quiz', (data) => {
        socket.broadcast.emit('release-quiz', data);
      });
    });
  }
  res.end();
}