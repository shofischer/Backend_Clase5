// Hoy vamos a crear juntas un servidor TCP básico. 
// Este servidor estará listo para escuchar conexiones desde otros
// programas (los "clientes") y mostrar en pantalla cualquier dato que reciba. 
// Aún no nos enfocaremos en los clientes, solo en construir el servidor.

// Objetivo:
// Configurar un servidor TCP que:
// Escuche en el puerto 4000.
// Detecte cuando alguien se conecta.
// Muestre en la consola cualquier mensaje que reciba.


// Paso 1: Importar el módulo 'net' que nos permite trabajar con TCP
const net = require('net');

// Paso 2: Crear el servidor TCP y definir el comportamiento al recibir una conexión
// usando el método createServer del módulo 'net'

const server = net.createServer((socket) => {
    // 'socket' representa la conexión con el cliente, es el parametro que recibe la función callback en createServer
  console.log('Cliente conectado');

  // Paso 3: Manejar datos recibidos
  // Escuchar el evento 'data' en el socket para recibir mensajes del cliente
  // El evento 'data' se dispara cada vez que el cliente envía datos al servidor
  // El parámetro 'data' contiene los datos enviados por el cliente
  // Convertimos los datos a string para mostrarlos en la consola
  // Usamos data.toString() para convertir el buffer a una cadena legible
  // socket con el metodo on escucha eventos, en este caso el evento 'data'
  socket.on('data', (data) => {
    console.log('Datos recibidos:', data.toString());
  });

  // Manejar cierre de conexión
  // Escuchar el evento 'end' para detectar cuando el cliente se desconecta
  // El evento 'end' se dispara cuando el cliente cierra la conexión
  // Mostramos un mensaje en la consola indicando que el cliente se ha desconectado
  socket.on('end', () => {
    console.log('El cliente se ha desconectado');
  });
});

// Paso 4: Habilitar el servidor para escuchar en el puerto 4000
server.listen(4000, () => {
  console.log('Servidor escuchando en el puerto 4000');
});

// podemos crear una variable para el puerto
// const PORT = 4000;
// server.listen(PORT, () => {
//   console.log(`Servidor escuchando en el puerto ${PORT}`);
// });

