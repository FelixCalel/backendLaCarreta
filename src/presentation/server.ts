// src/presentation/server.ts
import express, { Router } from 'express';
import { cacheMiddleware } from '../presentation/middleware/cache.middleware';
import path from 'path';
import cors from 'cors';
import { createServer } from 'http';
import WebSocket, { Server as WebSocketServer } from 'ws';
import { logger } from '../config/logger';

interface Options {
  port: number;
  host: string;
  routes: Router;
  public_path?: string;
}

export class Server {
  public readonly app = express();
  private readonly port: number;
  private readonly host: string;
  private readonly publicPath: string;
  private readonly routes: Router;

  constructor(options: Options) {
    const { port, host, routes, public_path = 'public' } = options;
    this.port = port;
    this.host = host;
    this.publicPath = public_path;
    this.routes = routes;
  }

  async start() {
    this.app.use(cors({ origin: '*' }));

    //* Middlewares
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(cacheMiddleware(300));

    //* Public Folder
    this.app.use(express.static(this.publicPath));

    //* Routes
    this.app.use('/api', this.routes);

    //* SPA
    this.app.get('*', (req, res) => {
      const indexPath = path.join(__dirname + `../../../${this.publicPath}/index.html`);
      res.sendFile(indexPath);
    });

    const server = createServer(this.app);
    const wss = new WebSocketServer({ server });

    wss.on('connection', (ws: WebSocket) => {
      //logger.info('WebSocket conexion establecida');

      ws.on('message', (message: WebSocket.Data) => {
        logger.info('Mensaje recibido: %s', message);
      });

      ws.send('Bienvenid@ al WebSocket server!');
    });

    server.listen(this.port, this.host, () => {
      logger.info(`✅ Servidor corriendo en "http://${this.host}:${this.port}"`);
    });
  }
}
