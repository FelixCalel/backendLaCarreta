import { createClient } from 'redis';
import { envs } from './envs';

let redisAvailable = false;
// Este flag indica si ya “avisamos” del error (para no repetirlo)
let redisErrorLogged = false;
const redisPassword = envs.REDIS_PASSWORD?.trim();

export const redisClient = createClient({
  socket: {
    host: envs.REDIS_HOST,
    port: envs.REDIS_PORT,
  },
  ...(redisPassword ? { password: redisPassword } : {}),
});

redisClient.on('connect', () => {
  console.log('Intentando conectar con Redis...');
});

redisClient.on('ready', () => {
  redisAvailable = true;
  // Como se reconectó bien, limpiamos el flag
  redisErrorLogged = false;
  console.log('✅ Conectado a Redis y listo para usar');
});

redisClient.on('error', (err) => {
  redisAvailable = false;
  // Solo mostramos la primera vez que entra en error
  if (!redisErrorLogged) {
    //console.error('❌ Error en Redis:', err.message);
    redisErrorLogged = true;
  }
});

export function isRedisAvailable() {
  return redisAvailable;
}

// Iniciamos la conexión (asincrónica)
redisClient.connect().catch((err) => {
  console.error('No se pudo establecer conexión con Redis:', err.message);
});
