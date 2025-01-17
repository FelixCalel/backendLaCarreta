import { Request, Response } from 'express';
import { RegistroUsuarioDto } from '../../domain/dtos/socios/auth_externos/registro-usuario.dto';
import { AuthExternoService } from '../services/auth_externos.service';
import { CustomError } from '../../domain/errors/custom.error';
import { LoginUsuarioDto } from '../../domain/dtos/socios/auth_externos/login-usuario.dto';
import { BuscarUsuariosDto } from '../../domain/dtos/socios/auth_externos/buscar-usuario.dto';
import { GetUsuarioMetadataUseCase } from '../../domain/use-case/usuarios/get-usuario-metadata';
import { RecuperarClaveDto } from '../../domain/dtos/socios/auth_externos/recuperar_clave.dto';


export class UsuarioController {
    constructor(
        public readonly authExternoService: AuthExternoService,
    ) { }

    public registro = async (req: Request, res: Response) => {
        const [error, registroUsuarioDto] = RegistroUsuarioDto.crear(req.body);

        console.log('Datos de registro recibidos:', registroUsuarioDto);

        if (error) {
            return res.status(400).json({ message: error });
        }

        try {
            const usuario = await this.authExternoService.registroUsuario(registroUsuarioDto!);
            res.status(201).json({ message: 'Usuario registrado exitosamente', usuario });
        } catch (err) {
            if (err instanceof Error) {
                console.error('Error en registro:', err.message);
                return res.status(500).json({ message: `Error al registrar el usuario: ${err.message}` });
            } else {
                console.error('Error desconocido en registro:', err);
                return res.status(500).json({ message: 'Error desconocido al registrar el usuario.' });
            }
        }
    }


    public login = async (req: Request, res: Response) => {
        const [error, loginUsuarioDto] = LoginUsuarioDto.login(req.body);

        if (error) {
            // Si hay un error en la validación de los datos de entrada, respondemos con un error 400
            return res.status(400).json({ error: 'Datos inválidos en la solicitud de login.' });
        }

        try {
            const usuario = await this.authExternoService.login(loginUsuarioDto!);
            return res.status(200).json({ message: 'Inicio de sesión exitoso', usuario });
        } catch (err) {
            // Si hay un error de autenticación (por ejemplo, contraseña incorrecta)
            if (err instanceof CustomError && err.statusCode === 400) {
                return res.status(400).json({ error: err.message });
            }
            // Si es un error de autenticación (por ejemplo, usuario no encontrado o contraseña incorrecta)
            if (err instanceof CustomError && err.statusCode === 401) {
                return res.status(401).json({ error: 'Error de autenticación: ' + err.message });
            }

            // Si es un error desconocido, devolvemos un error 500
            console.error('Error desconocido en login:', err);
            return res.status(500).json({ error: 'Error interno del servidor al iniciar sesión.' });
        }
    };


    public validateToken = async (req: Request, res: Response) => {
        const { token } = req.params;

        try {
            await this.authExternoService.validateEmail(token);
            res.status(200).json({ message: 'El correo fue validado correctamente.' });
        } catch (err) {
            if (err instanceof Error) {
                console.error('Error en validateToken:', err.message);  // Imprime el mensaje de error
                throw CustomError.forbidden(`Token inválido o expirado: ${err.message}`);
            } else {
                console.error('Error desconocido en validateToken:', err);
                throw CustomError.internalServer('Error desconocido al validar el token.');
            }
        }
    }

    // Este método debería ser para solicitar el cambio
    public recuperarClaveEmail = async (req: Request, res: Response) => {
        const [error, recuperarClaveDto] = RecuperarClaveDto.recuperarClave(req.body);
      
        if (error) {
          return res.status(400).json({ message: error });
        }
      
        try {
          await this.authExternoService.cambio_clave_email(recuperarClaveDto!);
          res.status(200).json({ message: 'Se envió un correo para restablecer la clave.' });
        } catch (err) {
          if (err instanceof Error) {
            console.error('Error en recuperarClaveEmail:', err.message);
            res.status(500).json({ 
              message: `Error al enviar el correo de restablecimiento de clave: ${err.message}` 
            });
          }
        }
      }
      
    // Este método debería ser para realizar el cambio
    public cambiarClave = async (req: Request, res: Response) => {
        const [error, recuperarClaveDto] = RecuperarClaveDto.recuperarClave(req.body);
      
        if (error) {
          return res.status(400).json({ message: error });
        }
      
        try {
          const result = await this.authExternoService.cambio_clave(recuperarClaveDto!);
          
          if (!result) {
            throw new Error('No fue posible cambiar la contraseña.');
          }
          
          res.status(200).json({ 
            message: 'La contraseña fue cambiada satisfactoriamente.' 
          });
        } catch (err) {
          if (err instanceof Error) {
            console.error('Error en cambiarClave:', err.message);
            res.status(500).json({ 
              message: `Error al cambiar la contraseña: ${err.message}` 
            });
          }
        }
      }


    public asignarRutas = async (req: Request, res: Response) => {
        const userId = parseInt(req.params.id, 10);  // Obtener el id del usuario desde los parámetros
        const { rutaId } = req.body;  // Obtener el arreglo de rutas desde el cuerpo de la solicitud

        if (!rutaId || !Array.isArray(rutaId)) {
            return res.status(400).json({ message: 'El campo rutaId es requerido y debe ser un arreglo de IDs.' });
        }

        try {
            const usuarioActualizado = await this.authExternoService.asignarRutasAUsuario(userId, rutaId);

            res.status(200).json({
                message: 'Rutas asignadas con éxito al usuario.',
                usuario: usuarioActualizado,
            });
        } catch (error) {
            console.error('Error al asignar las rutas:', error);
            res.status(500).json({ message: 'Error al asignar las rutas.' });
        }
    }

    public sincronizarContrasena = async (req: Request, res: Response) => {
  try {
    const { correo } = req.body;
    
    if (!correo) {
      return res.status(400).json({ 
        message: 'El correo es requerido' 
      });
    }

    const resultado = await this.authExternoService.sincronizarContrasena(correo);
    res.status(200).json(resultado);
  } catch (error) {
    console.error('Error en sincronizarContrasena:', error);
    res.status(500).json({ 
      message: 'Error al sincronizar la contraseña',
      success: false
    });
  }
}


    public desasignarRutas = async (req: Request, res: Response) => {
        const userId = parseInt(req.params.id, 10);
        const { rutaId } = req.body;

        if (!rutaId || !Array.isArray(rutaId)) {
            return res.status(400).json({ message: 'El campo rutaId es requerido y debe ser un arreglo de IDs.' });
        }

        try {
            // Llamar al servicio para desasignar las rutas
            const usuarioActualizado = await this.authExternoService.desasignarRutasDeUsuario(userId, rutaId);

            // Devolver el usuario con las rutas desasignadas
            res.status(200).json({
                message: 'Rutas desasignadas con éxito al usuario.',
                usuario: usuarioActualizado,
            });
        } catch (error) {
            console.error('Error al desasignar las rutas:', error);
            res.status(500).json({ message: 'Error al desasignar las rutas.' });
        }
    }


// UsuarioController.ts (continuación)

// UsuarioController.ts

public obtenerDatosPorCorreo = async (req: Request, res: Response) => {
    try {
      const { correo } = req.body; // <= Aquí obtienes "correo" desde el body
      
      if (!correo) {
        return res.status(400).json({ message: "Falta el 'correo' en el body" });
      }
  
      // Llamada a tu servicio que busca por correo
      const usuario = await this.authExternoService.obtenerDatosPorCorreo(correo);
  
      if (!usuario) {
        return res.status(404).json({ message: "No se encontró un usuario con ese correo" });
      }
  
      return res.status(200).json({ usuario });
    } catch (err) {
      console.error("Error en obtenerDatosPorCorreo:", err);
      return res.status(500).json({ message: "Error interno al obtener datos del usuario" });
    }
  };
  
  




    public getAll = async (req: Request, res: Response) => {
        const [error, buscarUsuariosDto] = BuscarUsuariosDto.crear(req.body);
        if (error) throw CustomError.badRequest(error);  // Lanzar badRequest si hay error en los filtros de búsqueda

        try {
            // Asegúrate de desestructurar el objeto con las propiedades correctas
            const { usuarios, total, page, limit } = await this.authExternoService.lista_usuarios(buscarUsuariosDto!);

            // Mostrar en la terminal un mensaje cuando se obtienen los usuarios exitosamente
            console.log(`Lista de usuarios obtenida exitosamente: ${usuarios.length} usuarios`);

            // Enviar la respuesta con usuarios, total, page y limit
            return res.status(200).json({
                message: 'Lista de usuarios obtenida exitosamente',
                usuarios,
                total,
                page,
                limit
            });
        } catch (err) {
            if (err instanceof Error) {
                console.error('Error en getAll:', err.message);  // Imprime el mensaje de error
                throw CustomError.internalServer(`Error al obtener la lista de usuarios: ${err.message}`);
            } else {
                console.error('Error desconocido en getAll:', err);
                throw CustomError.internalServer('Error desconocido al obtener la lista de usuarios.');
            }
        }
    };

    public getUsuarioMetadata = async (req: Request, res: Response) => {

        const usuarioCase = new GetUsuarioMetadataUseCase();
        const metadata = await usuarioCase.execute();
        return res.json(metadata);
    }


    public actualizarEstado = async (req: Request, res: Response) => {
        const { id } = req.params;  // Obtener el id del usuario desde los parámetros
        const { estaActivo } = req.body;  // Obtener el estado desde el cuerpo de la solicitud

        if (typeof estaActivo !== 'boolean') {
            return res.status(400).json({ message: 'El estado debe ser un valor booleano' });
        }

        // Convertir el id a number (parseInt lo convierte a número)
        const userId: number = parseInt(id, 10);

        // Verificar si la conversión fue exitosa
        if (isNaN(userId)) {
            return res.status(400).json({ message: 'El id debe ser un número válido' });
        }

        try {
            // Llamar al servicio para actualizar el estado del usuario
            const usuarioActualizado = await this.authExternoService.actualizarEstadoUsuario(userId, estaActivo);

            if (!usuarioActualizado) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }

            // Devolver el usuario con el estado actualizado
            res.status(200).json({
                message: 'Estado actualizado correctamente.',
                usuario: usuarioActualizado,
            });
        } catch (error) {
            console.error('Error al actualizar el estado del usuario:', error);
            res.status(500).json({ message: 'Error al actualizar el estado del usuario.' });
        }
    }




}
