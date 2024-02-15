

import { Request, Response } from 'express';
import { RegistroUsuarioDto } from '../../domain/dtos/socios/auth_externos/registro-usuario.dto';
import { AuthExternoService } from '../services/auth_externos.service';
import { CustomError } from '../../domain/errors/custom.error';
import { LoginUsuarioDto } from '../../domain/dtos/socios/auth_externos/login-usuario.dto';


export class UsuarioController {


   constructor(
    public readonly authExternoService: AuthExternoService
   ){}

   private handleError = (error: unknown, res: Response)=>{
      console.log(error)
      if (error instanceof CustomError){
        
         return res.status(error.statusCode).json({ error: error.message})
      }
      console.log(`${error}`)
      return res.status(500).json({ error: 'Internal server error'})
   }



   public registro = async ( req: Request, res: Response) => {

        const [error,registroUsuarioDto] = RegistroUsuarioDto.crear(req.body);
        if ( error ) return res.status(400).json(error)

        this.authExternoService.registroUsuario(registroUsuarioDto!)
        .then( (usuario) => res.json(usuario))
        .catch( error => this.handleError(error, res));

      //  res.json(registroUsuarioDto);

   }

    public login = async( req: Request, res: Response) => {
      const [error, loginUsuarioDto] = LoginUsuarioDto.login(req.body)
      if (error) return res.status(400).json(error)

      this.authExternoService.login(loginUsuarioDto!)
      .then( (usuario) => res.json(usuario) 
      ).catch(error => this.handleError(error, res));
      
    }




}