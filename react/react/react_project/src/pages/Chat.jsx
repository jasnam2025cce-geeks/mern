
import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import api from '../api.js';
import './Chat.css';

function Chat() {

    const [username, setUsername] = useState('');
    const [joined, setJoined] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);

    const socketRef = useRef(null);
    const bottomRef = useRef(null);

    // Always keep hooks before conditional returns
    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    }, [messages]);

    useEffect(() => {
        return () => {
            socketRef.current?.disconnect();
        };
    }, []);

    // Join chat
    const joinChat = async (e) => {

        e.preventDefault();

        const name = username.trim();

        if (!name) {
            alert('Enter username');
            return;
        }

        try {

            const response = await api.get('/chat/messages');

            setMessages(response.data.messages);

            const socket = io('http://localhost:5000', {
                autoConnect: false
            });

            socketRef.current = socket;

            socket.on('connect', () => {
                console.log('Socket connected:', socket.id);
                socket.emit('join-chat', name);
                console.log('Joining chat as frontend:', name);
            });

            socket.on('receive-message', (newMessage) => {
                console.log('Received message:', newMessage);

                setMessages((previous) => [
                    ...previous,
                    newMessage
                ]);
            });

            socket.on('onlineUsers', (users) => {
                console.log('Online users:', users);
                setOnlineUsers(users);
            });

            socket.on('chat-error', (error) => {
                alert(error.message || 'Message could not be sent');
            });

            socket.on('connect_error', (error) => {
                console.log('Socket connection error:', error.message);
            });

            socket.connect();

            setUsername(name);
            setJoined(true);

        } catch (error) {

            console.log('Join error:', error);
            alert('Unable to connect to chat server');

        }
    };

    // Send message
    const sendMessage = (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        if (!socketRef.current?.connected) {
            alert('Socket is not connected');
            return;
        }

        socketRef.current.emit('send-message', {
            message: message.trim()
        });

        setMessage('');
    };

    // Join screen
    if (!joined) {

        return (
            <div className="join-container">

                <form className="join-box" onSubmit={joinChat}>

                    <h1>ChatConnect</h1>

                    <p>Connect and chat with everyone</p>

                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                    />

                    <button type="submit">
                        Join Chat
                    </button>

                </form>

            </div>
        );
    }

    // Chat screen
    return (

        <div className="chat-container">

            <aside className="chat-sidebar">

                <h2>ChatConnect</h2>

                <div className="profile-info">
                    <span className="status-dot"></span>
                    {username}
                </div>

                <h3>Online Users ({onlineUsers.length})</h3>

                <div className="users-list">

                    {onlineUsers.map((user, index) => (

                        <div className="user-item" key={index}>
                            <span className="status-dot"></span>
                            {user}
                        </div>

                    ))}

                </div>

            </aside>

            <main className="chat-main">

                <header className="chat-header">

                    <div>
                        <h2>General Chat</h2>
                        <p>Welcome to the group conversation</p>
                    </div>

                    <span className="room-status">Live</span>

                </header>

                <section className="messages-area">

                    {messages.map((msg) => (

                        <div
                            key={msg._id}
                            className={
                                msg.username === username
                                    ? 'message-row own-message'
                                    : 'message-row'
                            }
                        >

                            <div className="message-content">

                                <strong>{msg.username}</strong>

                                <p>{msg.message}</p>

                                <small>
                                    {new Date(
                                        msg.createdAt
                                    ).toLocaleTimeString()}
                                </small>

                            </div>

                        </div>

                    ))}

                    <div ref={bottomRef}></div>

                </section>

                <form
                    className="message-form"
                    onSubmit={sendMessage}
                >

                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={message}
                        onChange={(e) =>
                            setMessage(e.target.value)
                        }
                    />

                    <button type="submit">Send</button>

                </form>

            </main>

        </div>
    );
}

export default Chat;
