import app from './app.js';
import env from './config/env.js';

const server = app.listen(env.port, () => {
  console.log(`API Trouve ton artisan en écoute sur le port ${env.port}`);
});

process.on('SIGTERM', () => {
  server.close(() => {
    console.log('Arrêt du serveur Express');
  });
});
