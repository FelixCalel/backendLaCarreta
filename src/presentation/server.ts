import express, { Router } from 'express';
import { cacheMiddleware } from '../presentation/middleware/cache.middleware';
import path from 'path';
import cors from 'cors';
import { createServer } from 'http';
import WebSocket, { Server as WebSocketServer } from 'ws';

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
    this.app.use(this.routes);

    //* SPA
    this.app.get('*', (req, res) => {
      const indexPath = path.join(__dirname + `../../../${this.publicPath}/index.html`);
      res.sendFile(indexPath);
    });

    const server = createServer(this.app);
    const wss = new WebSocketServer({ server });

    wss.on('connection', (ws: WebSocket) => {
      console.log('WebSocket connection established');

      ws.on('message', (message: WebSocket.Data) => {
        console.log('received: %s', message);
      });

      ws.send('Welcome to WebSocket server!');
    });

    server.listen(this.port, this.host, () => {
      console.log(`✅ Servidor corriendo en "https://${this.host}:${this.port}"\n`);
    });
  }
}
