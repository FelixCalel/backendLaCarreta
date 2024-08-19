import { Request, Response } from 'express';
import { RegistroUsuarioDto } from '../../domain/dtos/socios/auth_externos/registro-usuario.dto';
import { AuthExternoService } from '../services/auth_externos.service';
import { CustomError } from '../../domain/errors/custom.error';
import { LoginUsuarioDto } from '../../domain/dtos/socios/auth_externos/login-usuario.dto';
import { RegistroUsuarioHijoDto } from '../../domain/dtos/socios/auth_externos/registro-usuario-hijo.dto';
import { ActivarUsuarioHijoDto } from '../../domain/dtos/socios/auth_externos/activar-usuario-hijo.dto';
import { RecuperarClaveDto } from '../../domain/dtos/socios/auth_externos/recuperar_clave.dto';

export class AuthController {
    constructor(
        public readonly authExternoService: AuthExternoService,
    ) {}

    // Manejo de errores
    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
    }

    // Registro de usuario principal
    public registro = async (req: Request, res: Response) => {
        const [error, registroUsuarioDto] = RegistroUsuarioDto.crear(req.body);
        if (error) return res.status(400).json({ error });

        try {
            const usuario = await this.authExternoService.registroUsuario(registroUsuarioDto!);
            res.status(201).json(usuario);
        } catch (error) {
            this.handleError(error, res);
        }
    }

    // Registro de usuario hijo
    public crearUsuarioHijo = async (req: Request, res: Response) => {
        const [error, registroUsuarioHijoDto] = RegistroUsuarioHijoDto.crear(req.body);
        if (error) return res.status(400).json({ error });

        try {
            const usuario = await this.authExternoService.registroUsuarioHijo(registroUsuarioHijoDto!);
            res.status(201).json(usuario);
        } catch (error) {
            this.handleError(error, res);
        }
    }

    // Activación de usuario hijo
    public activarUsuarioHijo = async (req: Request, res: Response) => {
        const [error, activarUsuarioHijoDto] = ActivarUsuarioHijoDto.actualizar(req.body);
        if (error) return res.status(400).json({ error });

        try {
            const usuario = await this.authExternoService.activarUsuarioHijo(activarUsuarioHijoDto!);
            res.status(201).json(usuario);
        } catch (error) {
            this.handleError(error, res);
        }
    }

    // Inicio de sesión
    public login = async (req: Request, res: Response) => {
        const [error, loginUsuarioDto] = LoginUsuarioDto.login(req.body);
        if (error) return res.status(400).json({ error });

        try {
            const usuario = await this.authExternoService.login(loginUsuarioDto!);
            res.status(200).json(usuario);
        } catch (error) {
            this.handleError(error, res);
        }
    }

    // Validación de correo electrónico (desde un enlace de verificación)
    public validateEmail = async (req: Request, res: Response) => {
        const { token } = req.params;

        try {
            await this.authExternoService.validateEmail(token);
            res.status(200).json('El correo fue validado correctamente.');
        } catch (error) {
            this.handleError(error, res);
        }
    }

    // Solicitud de restablecimiento de clave
    public recuperarClaveEmail = async (req: Request, res: Response) => {
        const { correo_electronico } = req.body;

        try {
            await this.authExternoService.cambio_clave_email({ correo_electronico });
            res.status(200).json('Se ha enviado un correo para restablecer la contraseña.');
        } catch (error) {
            this.handleError(error, res);
        }
    }

    // Restablecimiento de clave usando el token
    public cambiarClave = async (req: Request, res: Response) => {
        const { correo_electronico, clave, token } = req.body;

        try {
            const result = await this.authExternoService.cambio_clave({ correo_electronico, clave, token });
            if (!result) throw CustomError.badRequest('No fue posible cambiar la contraseña.');
            res.status(200).json('La contraseña fue cambiada satisfactoriamente.');
        } catch (error) {
            this.handleError(error, res);
        }
    }

    // Listado de usuarios hijos
    public lista = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).json({ error: "Es necesario un identificador válido" });

        try {
            const result = await this.authExternoService.lista_usuarios(id);
            res.status(200).json(result);
        } catch (error) {
            this.handleError(error, res);
        }
    }
}
