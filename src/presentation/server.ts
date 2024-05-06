import express, { NextFunction, Router,Response,Request } from 'express';
import path from 'path';
import cors from 'cors';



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

   // const {swaggerDocs}= require('swagger');
    const { port,host,routes, public_path = 'public', } = options;
    this.port = port;
    this.host = host;
    this.publicPath = public_path;
    this.routes = routes;
    
    

  }




  
  async start() {

    
    this.app.use(cors({
      origin: 'http://localhost:5173' // Permite solicitudes solo desde este origen
    }));

    //* Middlewares
    this.app.use( express.json() ); // raw
    this.app.use( express.urlencoded({ extended: true }) ); // x-www-form-urlencoded


    //* Public Folder
    this.app.use( express.static( this.publicPath ) );

    //* Docs

    //* Routes
    this.app.use( this.routes );

    //* SPA /^\/(?!api).*/  <== Únicamente si no empieza con la palabra api
    this.app.get('*', (req, res) => {
      const indexPath = path.join( __dirname + `../../../${ this.publicPath }/index.html` );
      res.sendFile(indexPath);
    });

  
    
    

    this.app.listen(this.port,this.host, () => {
      console.log(`Server running on port ${ this.port }`);
     
    });

  
  }

  

}
