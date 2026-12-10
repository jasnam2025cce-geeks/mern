import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import http from 'http';
import { Server } from 'socket.io';

import aiRoutes from './Routes/aiRoutes.js';
import chatRoutes from './Routes/chatRoutes.js';
import authRoutes from './Routes/authRoutes.js';

import Chat from './Models/Chat.js';
import { connection } from './Database.js';

const app = express();
const frontendOrigins = ['http://localhost:3000', 'http://localhost:5173'];

// Middleware
app.use(cors({
    origin: frontendOrigins,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/ai', aiRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/auth', authRoutes);

// HTTP and Socket.IO
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: frontendOrigins,
        methods: ['GET', 'POST'],
        credentials: true
    }
});

// Live Chat
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-chat', (username) => {
        username = String(username || '').trim().slice(0, 30);

        if (!username) return;

        socket.username = username;

        console.log(username, 'joined the chat');

        io.emit('user-joined', { username });
    });

    socket.on('send-message', async (data) => {
        try {
            if (!socket.username) return;

            const messageText = String(data?.message || '').trim();

            if (!messageText || messageText.length > 2000) return;

            const newMessage = await Chat.create({
                username: socket.username,
                message: messageText
            });

            io.emit('receive-message', newMessage);

        } catch (error) {
            console.log('Chat Error:', error.message);

            socket.emit('chat-error', {
                message: 'Message could not be sent'
            });
        }
    });

    socket.on('disconnect', () => {
        if (socket.username) {
            io.emit('user-left', { username: socket.username });
        }

        console.log('User disconnected:', socket.id);
    });
});

// Start Server
const PORT = process.env.PORT || 5001;

const startServer = async () => {
    try {
        await connection();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log('AI Routes connected successfully');
            console.log('Live Chat connected successfully');
            console.log('Authentication routes connected successfully');
        });

    } catch (error) {
        console.log('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();