import { Request, Response, NextFunction } from 'express';
import { redisClient, isRedisAvailable } from '../../config/redisClient';

const DEFAULT_TTL = 300;
let redisNotAvailableLogged = false;

async function deleteKeysByPattern(pattern: string): Promise<void> {
  let cursor = 0;

  do {
    const result = await redisClient.scan(cursor, {
      MATCH: pattern,
      COUNT: 200,
    });

    cursor = result.cursor;

    if (result.keys.length > 0) {
      await redisClient.del(result.keys);
    }
  } while (cursor !== 0);
}

function getInvalidationPatterns(pathname: string): string[] {
  const cleanPath = pathname.split('?')[0].replace(/\/+$/, '') || '/';
  const patterns = new Set<string>();

  patterns.add(`cache:${cleanPath}*`);

  const parent = cleanPath.includes('/')
    ? cleanPath.slice(0, cleanPath.lastIndexOf('/')) || '/'
    : cleanPath;

  if (parent !== cleanPath) {
    patterns.add(`cache:${parent}*`);
  }

  const segments = cleanPath.split('/').filter(Boolean);
  if (segments.length >= 2) {
    const scope = `/${segments[0]}/${segments[1]}`;
    patterns.add(`cache:${scope}*`);
  }

  return Array.from(patterns);
}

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
        const patterns = getInvalidationPatterns(req.path);
        await Promise.all(patterns.map((pattern) => deleteKeysByPattern(pattern)));
      } catch (err) {
        console.error('Error invalidando cache en Redis:', err);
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
