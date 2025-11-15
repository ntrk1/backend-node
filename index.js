
//IMPORTACIONES
const express = require('express');
require('dotenv').config();
const {dbConnection} = require('./database/config').dbConnection();


const app = express();
//ENDPOINT
app.use(express.json());

//INYECCION DEL PAQUETE SOCKET.IO
const server = require('http').createServer(app);
module.exports.io = require('socket.io')(server);
require('./sockets/socket');




//INYECCION DEL HTML
const path = require('path')
const publicPath = path.resolve(__dirname, 'public');
app.use(express.static(publicPath));


//ROUTES ENDPOINTS
app.use('/api/login', require('./routes/auth'));



//MAIN
server.listen(process.env.PORT, (err) => {
if (err) throw new Error(err);
console.log('puertos', process.env.PORT)
})