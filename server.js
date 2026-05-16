const { createServer } = require('node:http');
const WebSocket = require('ws');
const fs = require('fs');

const hostname = '127.0.0.1';
const port = 3000;
const wsPort = 8987;
const clientMap = new Map();

const server = createServer((req, res) => {
  res.statusCode = 200;
  let site = './index.html';
  let contentType = 'text/html';

  if(req.url == "/js/main.js"){
    site = './js/main.js';
    contentType = 'text/javascript';
  }
  if(req.url == "/remote.html"){
    site = './remote.html';
  }
  else if(req.url == "/display.html"){
    site = './display.html';
  }

  res.writeHead(200, { 'Content-Type':contentType});
  res.end(fs.readFileSync(site));
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

const wss = new WebSocket.Server({ port: wsPort });

// Connection event handler
wss.on('connection', (ws) => {
  console.log('New client connected');
  
  // Send a welcome message to the client
  ws.send('Welcome to the WebSocket server!');

  // Message event handler
  ws.on('message', (message) => {
    console.log(`Received: ${message}`);
    // Echo the message back to the client
    ws.send(`Server received: ${message}`);
  });

  // Close event handler
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

console.log('WebSocket server is running on ws://localhost:8080');
