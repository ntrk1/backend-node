const {io} = require('../index');


//CONEXION DEL CLIENTE A LA PAGINA
io.on('connection', client => {
    console.log('cliente conectado')
    client.on('disconnect', () => {
        console.log('cliente desconectado');
    });

    client.on('conexion', (payload) => {
        console.log('Nueva conexion', payload);
        io.emit('conexion', {server: 'Acceso registrado'});
    });
});