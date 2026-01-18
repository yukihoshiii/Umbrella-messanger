import { Socket, Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { query } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

interface AuthenticatedSocket extends Socket {
    user?: any;
}

export const handleChat = (io: Server) => {
    io.use((socket: AuthenticatedSocket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) return next(new Error('Authentication error'));

        try {
            const decoded = jwt.verify(token, JWT_SECRET);
            socket.user = decoded;
            next();
        } catch (err) {
            next(new Error('Authentication error'));
        }
    });

    io.on('connection', (socket: AuthenticatedSocket) => {
        console.log(`User connected: ${socket.user.email}`);

        socket.on('join_channel', (channelId: string) => {
            socket.join(channelId);
            console.log(`User ${socket.user.email} joined channel ${channelId}`);
        });

        socket.on('send_message', async (data: { channelId: string, content: string }) => {
            const { channelId, content } = data;

            try {
                // Save to DB
                const result = await query(
                    'INSERT INTO messages (channel_id, sender_id, content) VALUES ($1, $2, $3) RETURNING *',
                    [channelId, socket.user.id, content]
                );

                const newMessage = result.rows[0];

                // Broadcast to channel
                io.to(channelId).emit('new_message', {
                    ...newMessage,
                    sender_email: socket.user.email
                });
            } catch (error) {
                console.error('Error saving message:', error);
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });
    });
};
