// src/config/logger.ts
import { format, createLogger, transports } from 'winston';

// Configuración básica de Winston (recomendado)
export const logger = createLogger({
  level: process.env.NODE_ENV === 'development' ? 'info' : 'debug',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.errors({ stack: true }),
    format.splat(),
    format.json()
  ),
  transports: [
    new transports.Console({
      format: format.combine(
        format.colorize(),
        format.printf(({ level, message, timestamp, stack }) => {
          return `${timestamp} [${level}]: ${stack || message}`;
        })
      )
    })
  ]
});

// Opcional: Logger simple alternativo sin dependencias
/*
export const logger = {
  info: (message: string) => console.log(`[INFO] ${new Date().toISOString()} - ${message}`),
  error: (message: string) => console.error(`[ERROR] ${new Date().toISOString()} - ${message}`),
  warn: (message: string) => console.warn(`[WARN] ${new Date().toISOString()} - ${message}`),
  debug: (message: string) => console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`)
};
*/