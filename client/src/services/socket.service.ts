import { io, Socket } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

class SocketService {
    public socket: Socket | null = null;

    connect(token: string) {
        this.socket = io(SOCKET_URL, {
            auth: { token }
        });

        this.socket.on('connect', () => {
            console.log('Connected to socket server');
        });

        this.socket.on('connect_error', (err) => {
            console.error('Socket connection error:', err.message);
        });
    }

    joinChannel(channelId: string) {
        this.socket?.emit('join_channel', channelId);
    }

    sendMessage(channelId: string, content: string) {
        this.socket?.emit('send_message', { channelId, content });
    }

    onNewMessage(callback: (message: any) => void) {
        this.socket?.on('new_message', callback);
    }

    disconnect() {
        this.socket?.disconnect();
    }
}

export default new SocketService();
