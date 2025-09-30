const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

const PORT = process.env.PORT || 3000;

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Route to serve the index.html file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route to serve the video-call.html file
app.get('/video-call.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'video-call.html'));
});

// Socket.IO connection logic
io.on('connection', (socket) => {
    console.log('A user connected');

    // Listen for messages from clients
    socket.on('message', (msg) => {
        // Broadcast the message to all clients except the sender
        socket.broadcast.emit('message', msg);
    });

    // Listen for video call requests from clients
    socket.on('videoCall', (username) => {
        // Broadcast the video call request to all clients
        socket.broadcast.emit('videoCall', username);
    });

    // Listen for disconnection
    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});