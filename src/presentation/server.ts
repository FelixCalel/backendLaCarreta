import express, { Router } from "express";
import { cacheMiddleware } from "../presentation/middleware/cache.middleware";
import path from "path";
import cors from "cors";
import helmet from "helmet";
import { envs } from "../config/envs";
import { createServer } from "http";
import WebSocket, { Server as WebSocketServer } from "ws";
import { logger } from "../config/logger";
import { initDB, prisma } from "../config/database";
import { createApolloServer } from "../graphql";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "../config/swagger.config";
import { WssService } from "./services/wss.service";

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
    const { port, host, routes, public_path = "public" } = options;
    this.port = port;
    this.host = host;
    this.publicPath = public_path;
    this.routes = routes;
  }

  async start() {
    await initDB();
    const apolloServer = await createApolloServer();

    const extraAllowedOrigins = String(envs.CORS_ALLOWED_ORIGINS || "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);

    const allowedOrigins = new Set<string>([
      envs.FRONTEND_URL,
      ...extraAllowedOrigins,
    ]);

    this.app.use(helmet());
    this.app.use(cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);

        if (allowedOrigins.has(origin)) {
          return callback(null, true);
        }

        return callback(new Error(`CORS origin not allowed: ${origin}`));
      },
      credentials: true
    }));
    this.app.use(express.json({ limit: "50mb" }));
    this.app.use(express.urlencoded({ extended: true, limit: "50mb" }));
    this.app.use(cacheMiddleware(300));

    //* Public Folder
    this.app.use(express.static(this.publicPath));

    //* Swagger API Docs
    this.app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

    //* Conexion DB
    this.app.get("/health", async (_req, res) => {
      try {
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).send("OK");
      } catch (err) {
        logger.error("BD sin respuesta 🔴", { err });
        res.status(500).send("DB DOWN");
      }
    });

    //* Routes
    this.app.use("/api", this.routes);

    apolloServer.applyMiddleware({ app: this.app as any, path: "/graphql" });

    //* SPA
    this.app.get("*", (_req, res) => {
      const indexPath = path.join(
        __dirname + `../../../${this.publicPath}/index.html`
      );
      res.sendFile(indexPath);
    });

    const server = createServer(this.app);
    const wss = new WebSocketServer({ server, path: '/ws' });

    WssService.init({ server: wss });

    wss.on("connection", (ws: WebSocket) => {
      ws.on("message", (msg) => console.log("Mensaje recibido:", msg));

      ws.send(
        JSON.stringify({
          type: "WELCOME",
          message: "Bienvenid@ al WebSocket server!",
          timestamp: Date.now(),
        })
      );
    });

    server.listen(this.port, this.host, () => {
      logger.info(
        `✅ Servidor corriendo en "http://${this.host}:${this.port}"`
      );
    });
  }
}
