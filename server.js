// Servidor de señalización propio para Mundo del Caos (PeerJS).
// Solo ayuda a los celulares y a la computadora a encontrarse; la partida viaja entre ellos.
const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

PeerServer({
  port,
  path: '/mdc',          // debe coincidir con PEERCFG.path en el juego
  proxied: true,         // necesario detrás de Render, Railway o similares
  allow_discovery: false // nadie puede listar las salas
});

console.log('Servidor PeerJS de Mundo del Caos escuchando en el puerto ' + port + ' (ruta /mdc)');
