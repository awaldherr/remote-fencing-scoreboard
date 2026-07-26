const { createServer } = require('node:http');
const WebSocket = require('ws');
const fs = require('fs');

const hostname = '127.0.0.1';
const port = 3000;
const wsPort = 8987;
var clientCounter = 1;
const clientMap = new Map();

const server = createServer((req, res) => {
  res.statusCode = 200;
  let site = './index.html';
  let contentType = 'text/html';

  if(req.url == "/media/alarm.wav"){
    site = './media/alarm.wav';
    contentType = 'audio/wav';
  }
  if(req.url == "/media/beep.wav"){
    site = './media/beep.wav';
    contentType = 'audio/wav';
  }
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
  let clientInfo = {
    clientId: "CLI"+clientCounter.toString(),
    clientType: "client",
    clientWebsocket: ws,
  }

  clientCounter++;
  console.log(`New client connected, give id ${clientInfo.clientId}`);
  ws.send(JSON.stringify(clientInfo.clientId));
  clientMap.set(clientInfo.clientId, clientInfo);

  // Message event handler
  ws.on('message', (message) => {
    console.log(`Received stateupdate from client ${clientInfo.clientId}`);
    var state = JSON.parse(message);
    distributeState(clientInfo, state);
  });

  // Close event handler
  ws.on('close', () => {
    console.log(`Client id ${clientInfo.clientId} disconnected`);
    clientMap.delete(clientInfo.clientId);
  });
});

function distributeState(sender, stateobject){
  const toDistribute = structuredClone(stateobject);
  delete toDistribute.displayids;
  clientMap.forEach(clientInfo => {
    console.log(`Send to client ${clientInfo.clientId}`);
    clientInfo.clientWebsocket.send(JSON.stringify(toDistribute));
  });
  /*
  stateobject.displayids.forEach(clientid => {
    if(clientMap.has(clientid)){
      console.log(`Send state to client ${clientid}`);
      clientMap[clientid].send(toDistribute);
    }
  });
  */
}

console.log('WebSocket server is running on ws://localhost:8080');
