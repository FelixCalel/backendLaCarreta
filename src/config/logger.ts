// src/config/logger.ts
import path from 'path';
import { createLogger, format, transports } from 'winston';
import fs from 'fs';

// Aseguramos que la carpeta data/logs exista
const logDir = path.join(__dirname, '..', '..', 'src', 'data', 'logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const fileFormat = format.combine(
  format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  format.errors({ stack: true }),
  format.splat(),
  format.printf(({ timestamp, level, message, stack }) => {
    return `${timestamp} [${level}]: ${stack || message}`;
  })
);

export const logger = createLogger({
  level: 'info',
  format: fileFormat,
  transports: [
    // Transporte para consola
    new transports.Console({
      format: format.combine(
        format.colorize(),
        format.printf(({ timestamp, level, message, stack }) => {
          return `${timestamp} [${level}]: ${stack || message}`;
        })
      ),
    }),
    // Transporte para archivo en data/logs/logs.txt
    new transports.File({
      filename: path.join(logDir, 'logs.txt'),
      level: 'info', // O 'error' si solo quieres errores
      format: fileFormat,
    }),
  ],
});
