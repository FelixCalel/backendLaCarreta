import { Request, Response, NextFunction } from 'express';
import { redisClient, isRedisAvailable } from '../../config/redisClient';

const DEFAULT_TTL = 300;

let redisNotAvailableLogged = false;

export function cacheMiddleware(ttl = DEFAULT_TTL) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET') {
      return next();
    }

    if (!isRedisAvailable()) {
      if (!redisNotAvailableLogged) {
        console.log('Redis no disponible, se omite caché');
        redisNotAvailableLogged = true;
      }
      return next();
    }

    redisNotAvailableLogged = false;

    const key = `cache:${req.originalUrl}`;

    try {
      const cachedData = await redisClient.get(key);
      if (cachedData) {
        console.log(`⚡ [Cache HIT]: ${key}`);
        const data = JSON.parse(cachedData);
        return res.json(data);
      }

      const originalSend = res.send.bind(res);
      res.send = (body: any) => {
        try {
          let payload = body;
          if (typeof body === 'string') {
            try {
              payload = JSON.parse(body);
            } catch (e) {
            }
          }
          redisClient.set(key, JSON.stringify(payload), { EX: ttl })
            .catch(err => console.error('Error guardando en Redis:', err));
        } catch (err) {
          console.error('Fallo al cachear en Redis:', err);
        }
        return originalSend(body);
      };

      next();

    } catch (err) {
      console.error('Error en cacheMiddleware, se omite caché:', err);
      next();
    }
  };
}
