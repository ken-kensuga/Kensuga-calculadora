// Este archivo es un servidor de Node.js. No puede usar "document" aquí porque document solo existe en el navegador.

// "require" importa el módulo interno de Node llamado http.
const http = require('http');

// "const" declara una variable constante que no se puede reasignar.
const colors = ['red', 'blue', 'green', 'orange'];

// createServer crea el servidor y recibe una función que se ejecuta en cada petición.
const server = http.createServer(function (req, res) {
    // "req" es la solicitud que llega del cliente.
    // "res" es la respuesta que vamos a enviar.

    // Este header permite que cualquier origen pueda acceder a la respuesta.
    res.setHeader('Access-Control-Allow-Origin', '*');

    try {
        // Math.random() genera un número decimal entre 0 y 1.
        // Math.floor() redondea hacia abajo para usarlo como índice del array.
        const colorAleatorio = colors[Math.floor(Math.random() * colors.length)];

        // res.end() envía la respuesta al navegador y termina la conexión.
        res.end(colorAleatorio);
    } catch (error) {
        // "catch" captura cualquier error que ocurra dentro del try.
        res.statusCode = 500; // 500 es el código para error interno del servidor.
        res.end('Error interno del servidor');
    }
});

// Puerto donde el servidor escucha las solicitudes.
const PORT = 4000;

// server.listen inicia el servidor en el puerto definido.
server.listen(PORT, function () {
    // Esta función se llama cuando el servidor ya está listo.
    console.log('Servidor funcionando en http://localhost:' + PORT);
});
