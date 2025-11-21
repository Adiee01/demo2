const socketio = require('socket.io');

function attachSockets(server){
  const io = socketio(server);
  io.on('connection', (socket)=>{
    console.log('Socket connected', socket.id);
    socket.on('joinOrder', orderId => socket.join(orderId));
    socket.on('disconnect', ()=> console.log('Socket disconnected', socket.id));
  });
}

module.exports = { attachSockets };
