
import { Request, Response } from 'express';
import { RegistroUsuarioDto } from '../../domain/dtos/socios/auth_externos/registro-usuario.dto';
import { AuthExternoService } from '../services/auth_externos.service';
import { CustomError } from '../../domain/errors/custom.error';
import { LoginUsuarioDto } from '../../domain/dtos/socios/auth_externos/login-usuario.dto';
import { RegistroUsuarioHijoDto } from '../../domain/dtos/socios/auth_externos/registro-usuario-hijo.dto';
import { ActivarUsuarioHijoDto } from '../../domain/dtos/socios/auth_externos/activar-usuario-hijo.dto';
import { RecuperarClaveDto } from '../../domain/dtos/socios/auth_externos/recuperar_clave.dto';


export class UsuarioController {


   constructor(
      
    public readonly authExternoService: AuthExternoService,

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


    public validateToken = async( req: Request, res: Response) => {
      const { token } = req.params;
    
      this.authExternoService.validateEmail( token )
        .then( () =>{ 
                     
                     res.status(201).json('El correo fue validado correctamente.')
                    } )
        .catch( error => this.handleError(error, res) );
  
    }

    public recuperarClaveEmail = async (req: Request, res: Response) => {
      try {
          const { correo_electronico } = req.body;
          
          // Creación del DTO para recuperación de clave
          const recuperarClaveDto = new RecuperarClaveDto(correo_electronico);
  
          await this.authExternoService.cambio_clave_email(recuperarClaveDto);
  
          res.status(201).json('El correo de restablecimiento fue enviado correctamente.');
      } catch (error) {
          this.handleError(error, res);
      }
  }
  
  

   public cambarClave = async (req: Request, res: Response) => {
      const {correo_electronico, clave, token} = req.body

   
      const result = await this.authExternoService.cambio_clave({correo_electronico,clave,token});
      console.log(result);
      
      if (!result) throw CustomError.badRequest('No fue posible cambiar contraseña.')
      

      res.status(201).json('la contraseña fue cambiada satisfactoriamente.')

    
      

   }

   public lista= async (req: Request, res: Response) => {
      
      const id = parseInt(req.params.id)
      if(id){
      const result = await this.authExternoService.lista_usuarios(id)
      res.status(200).json(result)
      }
      else{
         res.status(401).json({error:"es necesario un identificador de admin"})
      } 
   }

   public crearUsuarioHijo = async (req: Request, res: Response) => {
      console.log(req.body)
      const [error,registroUsuarioHijoDto] = RegistroUsuarioHijoDto.crear(req.body);
      
        if ( error ) return res.status(400).json(error)

        this.authExternoService.registroUsuarioHijo(registroUsuarioHijoDto!)
        .then( (usuario) => res.json(usuario))
        .catch( error => this.handleError(error, res));

   }

   public activarUsuarioHijo = async( req: Request, res: Response) => {
      console.log(req.body)
      req.body.password = req.body.nuevaClave
      const [error,activarUsuarioHijoDto] = ActivarUsuarioHijoDto.actualizar(req.body)
      if (error) return res.status(400).json(error)

      this.authExternoService.activarUsuarioHijo(activarUsuarioHijoDto!)
      .then( (usuario) => res.status(201).json(usuario))
      .catch( error => this.handleError(error, res));   
   }


   

}