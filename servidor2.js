/*Ejercicios
Ejercicio 1: Crear el servidor básico
Objetivo: Configurar un servidor TCP que escuche en el puerto 5000.
Guía paso a paso:
1. Crea un archivo llamado servidor.js.
2. Importa el módulo que te permite trabajar con servidores TCP
(net).*/

/*3. Usa el método que crea un servidor.
o Pista: Este método necesita una función que se ejecuta
cuando alguien se conecta.
Ejercicio 2: Detectar conexiones de clientes ---YA REALIZADO CUANDO CREE EL SERVIDOR ---
Objetivo: Mostrar en la consola cuando un cliente se conecta al servidor.
Guía paso a paso:
1. Revisa la función que agregaste al crear el servidor.
o Pista: Esa función se ejecuta cada vez que un cliente se
conecta.
2. Dentro de esa función, agrega un mensaje en la consola que diga:
"¡Un cliente se ha conectado!". 
3. Verifica que el mensaje aparezca cuando el servidor recibe una
conexión.

Ejercicio 3: Recibir y mostrar datos del cliente ---YA REALIZADO CUANDO CREE EL socket ---
Objetivo: Mostrar en la consola cualquier mensaje que el cliente envíe al
servidor.
Guía paso a paso:
1. Usa el evento data para detectar cuando el cliente envía datos.
o Pista: El evento se llama en el socket que representa la
conexión del cliente.
2. En el callback del evento, convierte los datos recibidos (buffer) en
texto usando .toString().
3. Muestra el mensaje en la consola con un texto como:
"Mensaje recibido del cliente: <mensaje>".

Ejercicio 4: Responder al cliente
Objetivo: Enviar una respuesta al cliente después de recibir un mensaje.
Guía paso a paso:
1. Dentro del evento data, agrega una línea para enviar datos al
cliente.
o Pista: Usa el método que permite escribir datos en el socket.
2. Escribe un mensaje que diga:
"¡Hola, cliente! Tu mensaje fue recibido correctamente."
3. Verifica que el cliente reciba esta respuesta después de enviar un
mensaje.
Ejercicio 5: Detectar cuando el cliente se desconecta
Objetivo: Mostrar en la consola un mensaje cuando el cliente cierra la
conexión.
Guía paso a paso:
1. Usa el evento end para detectar cuándo el cliente se desconecta.
o Pista: Este evento también está disponible en el socket.
2. Dentro del callback del evento, agrega un mensaje en la consola
que diga:
"El cliente se ha desconectado."
3. Verifica que el mensaje aparezca después de que el cliente cierre la
conexión.*/

const net = require('net');

const server = net.createServer((socket) => {
  // Aquí manejaremos las conexiones de los clientes
  console.log("¡Un cliente se ha conectado!");

  socket.on("data", (data) => {
    const mensaje = data.toString();
    console.log(`Mensaje recibido del cliente: ${mensaje}`);
    socket.write("¡Hola, cliente! Tu mensaje fue recibido correctamente.");
  });

  socket.on("end", () => {
    console.log("El cliente se ha desconectado.");
  });
});

server.listen(5000, () => {
  console.log("Servidor escuchando en el puerto 5000");
});

/*Ejercicio Extra: Contador de Clientes Conectados
Esta parte es un extra de los primero cinco ejercicios, si no pueden
realizarlo no se preocupen, lo importante es que finalicen los primeros
cinco ejercicios (que es uno solo dividido en partes)
Consigna: Modificar el servidor TCP para que cuente cuántos clientes
están conectados al mismo tiempo y muestre este número en la consola.
Esto les permitirá entender cómo manejar múltiples clientes y trabajar
con variables globales.
¡Vamos a hacer nuestro servidor un poco más interesante! En este
ejercicio, modificaremos nuestro servidor para que pueda contar cuántos
clientes están conectados al mismo tiempo.
Objetivos centrales:
• Cada vez que un cliente se conecte, aumentaremos un contador.
• Cuando un cliente se desconecte, disminuiremos ese contador.
• Mostraremos en la consola cuántos clientes están conectados en
ese momento.
Guía paso a paso:
1. Paso 1: Crear una variable para el contador de clientes
o Antes de crear el servidor, declara una variable llamada
clientesConectados e inicialízala en 0.
o Pista: Esta variable será global, ya que debe funcionar para
todos los clientes.
2. Paso 2: Incrementar el contador al conectar un cliente
o En la función que se ejecuta cuando un cliente se conecta,
incrementa la variable clientesConectados.
o Muestra un mensaje en la consola que diga:
"Un cliente se ha conectado. Clientes conectados: X", donde
X es el número actual de clientes conectados.
3. Paso 3: Decrementar el contador al desconectar un cliente
o En el evento end, decrementa el valor de la variable
clientesConectados.
o Muestra un mensaje en la consola que diga:
"Un cliente se ha desconectado. Clientes conectados: X",
donde X es el número actual de clientes conectados.
4. Paso 4: Probar el servidor
o Inicia el servidor y observa cómo el contador cambia a
medida que se conectan y desconectan clientes.
o En este caso, no se preocupen por probarlo con clientes
reales, ya que el próximo paso será aprender a probar estos
servidores*/

let clientesConectados = 0;

const server2 = net.createServer((socket) => {
  clientesConectados++;
  console.log(`Un cliente se ha conectado. Clientes conectados: ${clientesConectados}`);
    socket.on("data", (data) => {
    const mensaje = data.toString();
    console.log(`Mensaje recibido del cliente: ${mensaje}`);
    socket.write("¡Hola, cliente! Tu mensaje fue recibido correctamente.");
  });

  socket.on("end", () => {
    clientesConectados--;
    console.log(`Un cliente se ha desconectado. Clientes conectados: ${clientesConectados}`);
  });
});

server2.listen(5000, () => {
  console.log("Servidor escuchando en el puerto 5000");
});
