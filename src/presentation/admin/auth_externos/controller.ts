import { Request, Response } from "express";
import { AuthExternoService } from "../../services/auth_externos.service";
import { RegistroUsuarioDto } from "../../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { LoginUsuarioDto } from "../../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { CustomError } from "../../../domain/errors/custom.error";
import { RecuperarClaveDto } from "../../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { BuscarUsuariosDto } from "../../../domain/dtos/socios/auth_externos/buscar-usuario.dto";
import { GetUsuarioMetadataUseCase } from "../../../domain/use-case/usuarios/get-usuario-metadata";

export class UsuarioController {
  constructor(public readonly authExternoService: AuthExternoService) {}
  public registro = async (req: Request, res: Response) => {
    const [error, registroUsuarioDto] = RegistroUsuarioDto.crear(req.body);
    console.log("Datos de registro recibidos:", registroUsuarioDto);
    if (error) {
      return res.status(400).json({ message: error });
    }

    try {
      const usuario = await this.authExternoService.registroUsuario(
        registroUsuarioDto!
      );
      res
        .status(201)
        .json({ message: "Usuario registrado exitosamente", usuario });
    } catch (err) {
      if (err instanceof Error) {
        console.error("Error en registro:", err.message);
        return res
          .status(500)
          .json({ message: `Error al registrar el usuario: ${err.message}` });
      } else {
        console.error("Error desconocido en registro:", err);
        return res
          .status(500)
          .json({ message: "Error desconocido al registrar el usuario." });
      }
    }
  };

  public login = async (req: Request, res: Response) => {
    const [error, loginUsuarioDto] = LoginUsuarioDto.login(req.body);
    if (error) {
      return res
        .status(400)
        .json({ error: "Datos inválidos en la solicitud de login." });
    }
    try {
      const usuario = await this.authExternoService.login(loginUsuarioDto!);
      return res
        .status(200)
        .json({ message: "Inicio de sesión exitoso", usuario });
    } catch (err) {
      if (err instanceof CustomError && err.statusCode === 400) {
        return res.status(400).json({ error: err.message });
      }
      if (err instanceof CustomError && err.statusCode === 401) {
        return res
          .status(401)
          .json({ error: "Error de autenticación: " + err.message });
      }
      console.error("Error desconocido en login:", err);
      return res
        .status(500)
        .json({ error: "Error interno del servidor al iniciar sesión." });
    }
  };

  public validateToken = async (req: Request, res: Response) => {
    const { token } = req.params;
    try {
      await this.authExternoService.validateEmail(token);
      res
        .status(200)
        .json({ message: "El correo fue validado correctamente." });
    } catch (err) {
      if (err instanceof Error) {
        console.error("Error en validateToken:", err.message);
        throw CustomError.forbidden(
          `Token inválido o expirado: ${err.message}`
        );
      } else {
        console.error("Error desconocido en validateToken:", err);
        throw CustomError.internalServer(
          "Error desconocido al validar el token."
        );
      }
    }
  };

  public recuperarClaveEmail = async (req: Request, res: Response) => {
    const [error, recuperarClaveDto] = RecuperarClaveDto.recuperarClave(
      req.body
    );
    if (error) {
      return res.status(400).json({ message: error });
    }
    try {
      await this.authExternoService.cambio_clave_email(recuperarClaveDto!);
      res
        .status(200)
        .json({ message: "Se envió un correo para restablecer la clave." });
    } catch (err) {
      if (err instanceof Error) {
        console.error("Error en recuperarClaveEmail:", err.message);
        res.status(500).json({
          message: `Error al enviar el correo de restablecimiento de clave: ${err.message}`,
        });
      }
    }
  };

  public cambiarClave = async (req: Request, res: Response) => {
    const [error, recuperarClaveDto] = RecuperarClaveDto.recuperarClave(
      req.body
    );
    if (error) {
      return res.status(400).json({ message: error });
    }
    try {
      const result = await this.authExternoService.cambio_clave(
        recuperarClaveDto!
      );
      if (!result) {
        throw new Error("No fue posible cambiar la contraseña.");
      }
      res.status(200).json({
        message: "La contraseña fue cambiada satisfactoriamente.",
      });
    } catch (err) {
      if (err instanceof Error) {
        console.error("Error en cambiarClave:", err.message);
        res.status(500).json({
          message: `Error al cambiar la contraseña: ${err.message}`,
        });
      }
    }
  };

  public asignarRutas = async (req: Request, res: Response) => {
    const userId = parseInt(req.params.id, 10);
    const { rutaId } = req.body;

    if (!rutaId || !Array.isArray(rutaId)) {
      return res.status(400).json({
        message: "El campo rutaId es requerido y debe ser un arreglo de IDs.",
      });
    }

    try {
      const usuarioActualizado =
        await this.authExternoService.asignarRutasAUsuario(userId, rutaId);
      res.status(200).json({
        message: "Rutas asignadas con éxito al usuario.",
        usuario: usuarioActualizado,
      });
    } catch (error) {
      console.error("Error al asignar las rutas:", error);
      res.status(500).json({ message: "Error al asignar las rutas." });
    }
  };

  public sincronizarContrasena = async (req: Request, res: Response) => {
    try {
      const { correo } = req.body;

      if (!correo) {
        return res.status(400).json({
          message: "El correo es requerido",
        });
      }
      const resultado = await this.authExternoService.sincronizarContrasena(
        correo
      );
      res.status(200).json(resultado);
    } catch (error) {
      console.error("Error en sincronizarContrasena:", error);
      res.status(500).json({
        message: "Error al sincronizar la contraseña",
        success: false,
      });
    }
  };

  public desasignarRutas = async (req: Request, res: Response) => {
    const userId = parseInt(req.params.id, 10);
    const { rutaId } = req.body;

    if (!rutaId || !Array.isArray(rutaId)) {
      return res.status(400).json({
        message: "El campo rutaId es requerido y debe ser un arreglo de IDs.",
      });
    }
    try {
      const usuarioActualizado =
        await this.authExternoService.desasignarRutasDeUsuario(userId, rutaId);

      res.status(200).json({
        message: "Rutas desasignadas con éxito al usuario.",
        usuario: usuarioActualizado,
      });
    } catch (error) {
      console.error("Error al desasignar las rutas:", error);
      res.status(500).json({ message: "Error al desasignar las rutas." });
    }
  };

  public obtenerDatosPorCorreo = async (req: Request, res: Response) => {
    try {
      const { correo } = req.body;
      if (!correo) {
        return res
          .status(400)
          .json({ message: "Falta el 'correo' en el body" });
      }
      const usuario = await this.authExternoService.obtenerDatosPorCorreo(
        correo
      );

      if (!usuario) {
        return res
          .status(404)
          .json({ message: "No se encontró un usuario con ese correo" });
      }
      return res.status(200).json({ usuario });
    } catch (err) {
      console.error("Error en obtenerDatosPorCorreo:", err);
      return res
        .status(500)
        .json({ message: "Error interno al obtener datos del usuario" });
    }
  };

  public actualizarRol = async (req: Request, res: Response) => {
    const userId = parseInt(req.params.id, 10);
    const { rolId } = req.body;
    if (!rolId) {
      return res.status(400).json({
        message: "El rolId es requerido en el cuerpo de la petición.",
      });
    }
    try {
      const usuarioActualizado =
        await this.authExternoService.actualizarRolDeUsuario(userId, rolId);
      if (!usuarioActualizado) {
        return res.status(404).json({
          message: "Usuario no encontrado o no se pudo actualizar el rol.",
        });
      }

      return res.status(200).json({
        message: "Rol actualizado correctamente.",
        usuario: usuarioActualizado,
      });
    } catch (error) {
      console.error("Error al actualizar el rol del usuario:", error);
      return res.status(500).json({
        message: "Error al actualizar el rol del usuario.",
      });
    }
  };

  public getAll = async (req: Request, res: Response) => {
    const [error, buscarUsuariosDto] = BuscarUsuariosDto.crear(req.body);
    if (error) throw CustomError.badRequest(error);
    try {
      const { usuarios, total, page, limit } =
        await this.authExternoService.lista_usuarios(buscarUsuariosDto!);
      return res.status(200).json({
        message: "Lista de usuarios obtenida exitosamente",
        usuarios,
        total,
        page,
        limit,
      });
    } catch (err) {
      if (err instanceof Error) {
        console.error("Error en getAll:", err.message);
        throw CustomError.internalServer(
          `Error al obtener la lista de usuarios: ${err.message}`
        );
      } else {
        console.error("Error desconocido en getAll:", err);
        throw CustomError.internalServer(
          "Error desconocido al obtener la lista de usuarios."
        );
      }
    }
  };

  public getUsuarioMetadata = async (req: Request, res: Response) => {
    const usuarioCase = new GetUsuarioMetadataUseCase();
    const metadata = await usuarioCase.execute();
    return res.json(metadata);
  };

  public actualizarEstado = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { estaActivo } = req.body;

    if (typeof estaActivo !== "boolean") {
      return res
        .status(400)
        .json({ message: "El estado debe ser un valor booleano" });
    }
    const userId: number = parseInt(id, 10);
    if (isNaN(userId)) {
      return res
        .status(400)
        .json({ message: "El id debe ser un número válido" });
    }
    try {
      const usuarioActualizado =
        await this.authExternoService.actualizarEstadoUsuario(
          userId,
          estaActivo
        );
      if (!usuarioActualizado) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }
      res.status(200).json({
        message: "Estado actualizado correctamente.",
        usuario: usuarioActualizado,
      });
    } catch (error) {
      console.error("Error al actualizar el estado del usuario:", error);
      res
        .status(500)
        .json({ message: "Error al actualizar el estado del usuario." });
    }
  };

  public exchangeFirebaseToken = async (req: Request, res: Response) => {
    console.log("Endpoint /exchange-token llamado");
    try {
      const { firebaseToken } = req.body;
      console.log("Token de Firebase recibido:", firebaseToken ? "SÍ" : "NO");

      if (!firebaseToken) {
        return res.status(400).json({ message: "Token de Firebase requerido" });
      }

      const result = await this.authExternoService.exchangeFirebaseToken(
        firebaseToken
      );
      console.log("Token del backend generado exitosamente");

      res.status(200).json({
        message: "Token intercambiado exitosamente",
        access_token: result.access_token,
        refresh_token: result.refresh_token,
        permissions: result.permissions,
      });
    } catch (error) {
      console.error("Error al intercambiar token de Firebase:", error);
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      res
        .status(500)
        .json({ message: "Error interno del servidor al intercambiar token" });
    }
  };
}
