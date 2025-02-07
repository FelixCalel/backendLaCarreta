import express, { Router } from "express";
import path from "path";
import cors from "cors";
import https from "https";
import fs from "fs";

interface Options {
  port: number;
  host: string;
  routes: Router;
  public_path?: string;
  use_https?: boolean; 
}

export class Server {
  public readonly app = express();
  private readonly port: number;
  private readonly host: string;
  private readonly publicPath: string;
  private readonly routes: Router;
  private readonly useHttps: boolean;

  constructor(options: Options) {
    const { port, host, routes, public_path = "public", use_https = false } = options;
    this.port = port;
    this.host = host;
    this.publicPath = public_path;
    this.routes = routes;
    this.useHttps = use_https;
  }

  async start() {
    this.app.use(cors({
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true
  }));

    //* Middlewares
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    //* Public Folder
    this.app.use(express.static(this.publicPath));

    //* Routes
    this.app.use(this.routes);

    //* SPA Handling
    this.app.get("*", (req, res) => {
      const indexPath = path.join(__dirname, `../../../${this.publicPath}/index.html`);
      res.sendFile(indexPath);
    });

    if (this.useHttps) {
      try {
        const sslOptions = {
          key: fs.readFileSync(path.join(__dirname, "../../server.key")),
          cert: fs.readFileSync(path.join(__dirname, "../../server.crt")),
          ca: fs.readFileSync(path.join(__dirname, "../../ca.crt")),
        };
        

        https.createServer(sslOptions, this.app).listen(this.port, this.host, () => {
          console.log(`🚀 Servidor corriendo en "https://${this.host}:${this.port}"\n`);
        });
      } catch (error) {
        console.error("❌ Error al iniciar HTTPS:", error);
      }
    } else {
      this.app.listen(this.port, this.host, () => {
        console.log(`✅ Servidor HTTP corriendo en http://${this.host}:${this.port}\n`);
      });
    }
  }
}
