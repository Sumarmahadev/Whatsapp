const socket = io();

let username;
let textarea = document.querySelector('#textarea');
let messageArea = document.querySelector('.message__area');
let sendBtn = document.querySelector('#send-button');
let videoCallBtn = document.querySelector('#video-call-button');

do {
    username = prompt('Please enter your name');
} while (!username);

sendBtn.addEventListener('click', () => {
    sendMessage(textarea.value);
    textarea.value = ''; // Clear the textarea after sending the message
});

videoCallBtn.addEventListener('click', () => {
    socket.emit('videoCall', username);
});

function sendMessage(message) {
    let msg = {
        user: username,
        message: message.trim()
    };

    // Append the outgoing message to the message area
    appendMessage(msg, 'outgoing');

    // Send the message to the server
    socket.emit('message', msg);
}

function appendMessage(msg, type) {
    let mainDiv = document.createElement('div');
    let className = type === 'outgoing' ? 'outgoing' : 'incoming';
    mainDiv.classList.add(className, 'message');

    let markup = `
        <h4>${msg.user}</h4>
        <p>${msg.message}</p>
    `;

    mainDiv.innerHTML = markup;
    messageArea.appendChild(mainDiv);
}

// Listen for incoming messages from the server
socket.on('message', (msg) => {
    // Append the incoming message to the message area
    appendMessage(msg, 'incoming');
});

// Listen for video call requests from the server
socket.on('videoCall', (username) => {
    console.log(`Video call request from ${username}`);
  
    window.open(`video-call.html?username=${username}`, '_blank');
});