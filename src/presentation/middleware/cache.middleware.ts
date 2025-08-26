import { Request, Response, NextFunction } from 'express';
import { redisClient, isRedisAvailable } from '../../config/redisClient';

const DEFAULT_TTL = 300;
let redisNotAvailableLogged = false;

export function cacheMiddleware(ttl: number = DEFAULT_TTL) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!isRedisAvailable()) {
      if (!redisNotAvailableLogged) {
        //console.log('Redis no disponible, se omite caché');
        redisNotAvailableLogged = true;
      }
      return next();
    }
    redisNotAvailableLogged = false;

    if (req.method !== 'GET') {
      try {
        await redisClient.flushDb();
        console.log('🔄 Redis cache flush completo');
      } catch (err) {
        console.error('Error haciendo flushDb en Redis:', err);
      }
      return next();
    }

    const key = `cache:${req.originalUrl}`;
    try {
      const cachedData = await redisClient.get(key);
      if (cachedData) {
        console.log(`⚡ [Cache HIT]: ${key}`);
        return res.json(JSON.parse(cachedData));
      }

      const originalSend = res.send.bind(res);
      res.send = (body: any) => {
        let payload = body;
        if (typeof body === 'string') {
          try {
            payload = JSON.parse(body);
          } catch {
            // no es JSON válido, dejamos body como texto
          }
        }
        redisClient
          .set(key, JSON.stringify(payload), { EX: ttl })
          .catch((e) => console.error('Error guardando en Redis:', e));
        return originalSend(body);
      };

      next();
    } catch (err) {
      console.error('Error en cacheMiddleware, se omite caché:', err);
      next();
    }
  };
}
