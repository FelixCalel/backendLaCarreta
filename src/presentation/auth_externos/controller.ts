import { Request, Response } from 'express';
import { RegistroUsuarioDto } from '../../domain/dtos/socios/auth_externos/registro-usuario.dto';
import { AuthExternoService } from '../services/auth_externos.service';
import { CustomError } from '../../domain/errors/custom.error';
import { LoginUsuarioDto } from '../../domain/dtos/socios/auth_externos/login-usuario.dto';
import { GetAllPaisCase } from '../case-use/Pais/get-pais';


export class UsuarioController {
    constructor(
        public readonly authExternoService: AuthExternoService,
    ) {}

    private handleError = (error: unknown, res: Response) => {
        console.error(error);
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }

    public registro = async (req: Request, res: Response) => {
        const [error, registroUsuarioDto] = RegistroUsuarioDto.crear(req.body);
      
        if (error) return res.status(400).json(error);

        try {
            const usuario = await this.authExternoService.registroUsuario(registroUsuarioDto!);
            res.json(usuario);
        } catch (error) {
            this.handleError(error, res);
        }
    }

    public login = async (req: Request, res: Response) => {
        const [error, loginUsuarioDto] = LoginUsuarioDto.login(req.body);

        if (error) return res.status(400).json(error);

        try {
            const usuario = await this.authExternoService.login(loginUsuarioDto!);
            res.json(usuario);
        } catch (error) {
            this.handleError(error, res);
        }
    }

    public validateToken = async (req: Request, res: Response) => {
        const { token } = req.params;

        try {
            await this.authExternoService.validateEmail(token);
            res.status(201).json('El correo fue validado correctamente.');
        } catch (error) {
            this.handleError(error, res);
        }
    }

    public recuperarClaveEmail = async (req: Request, res: Response) => {
        const { correo } = req.body;

        try {
            await this.authExternoService.cambio_clave_email({ correo });
            res.status(201).json('Se envió un correo para restablecer la clave.');
        } catch (error) {
            this.handleError(error, res);
        }
    }

    public cambiarClave = async (req: Request, res: Response) => {
        const { correo, clave, token } = req.body;

        try {
            const result = await this.authExternoService.cambio_clave({ correo, clave, token });
            if (!result) throw CustomError.badRequest('No fue posible cambiar la contraseña.');
            res.status(201).json('La contraseña fue cambiada satisfactoriamente.');
        } catch (error) {
            this.handleError(error, res);
        }
    }

    public getAll = async (req: Request, res: Response) => {
        try {
            // Llamamos al método lista_usuarios del servicio para obtener todos los usuarios
            const usuarios = await this.authExternoService.lista_usuarios();
            res.json(usuarios); // Enviamos la lista de usuarios como respuesta en formato JSON
        } catch (error) {
            this.handleError(error, res); // En caso de error, se maneja con la función de manejo de errores
        }
    }
    
   }