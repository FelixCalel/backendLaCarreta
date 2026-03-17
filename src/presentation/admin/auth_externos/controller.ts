import { Request, Response } from "express";
import { AuthExternoService } from "../../services/auth_externos.service";
import { RegistroUsuarioDto } from "../../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { LoginUsuarioDto } from "../../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { CustomError } from "../../../domain/errors/custom.error";
import { RecuperarClaveDto } from "../../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { BuscarUsuariosDto } from "../../../domain/dtos/socios/auth_externos/buscar-usuario.dto";
import { GetUsuarioMetadataUseCase } from "../../../domain/use-case/usuarios/get-usuario-metadata";
import { envs } from "../../../config/envs";
import { WssService } from "../../services/wss.service";

export class UsuarioController {
  constructor(public readonly authExternoService: AuthExternoService) { }
  public registro = async (req: Request, res: Response) => {
    const [error, registroUsuarioDto] = RegistroUsuarioDto.crear(req.body);
    console.log("Datos de registro recibidos:", registroUsuarioDto);
    if (error) {
      return res.status(400).json({ message: error });
    }

    try {
      const frontendUrl = req.headers.origin || process.env.FRONTEND_URL;
      const ip = (req.headers['x-forwarded-for'] as string) || req.ip;
      const userAgent = req.headers['user-agent'];

      const usuario = await this.authExternoService.registroUsuario(
        registroUsuarioDto!,
        frontendUrl,
        { ip, userAgent }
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
        .json({ error });
    }
    try {
      const ip = (req.headers['x-forwarded-for'] as string) || req.ip;
      const userAgent = req.headers['user-agent'];

      const result = await this.authExternoService.login(loginUsuarioDto!, { ip, userAgent });
      return res.status(200).json(result);
    } catch (err) {
      if (err instanceof CustomError) {
        return res.status(err.statusCode).json({ error: err.message });
      }
      console.error("Error desconocido en login:", err);
      return res
        .status(500)
        .json({ error: "Error interno del servidor al iniciar sesión." });
    }
  };

  public verifyLogin = async (req: Request, res: Response) => {
    const { userId, code } = req.body;
    if (!userId || !code) return res.status(400).json({ error: "Faltan datos." });

    try {
      const result = await this.authExternoService.verifyLogin2FA(userId, code);
      return res.status(200).json(result);
    } catch (err) {
      if (err instanceof CustomError) {
        return res.status(err.statusCode).json({ error: err.message });
      }
      console.error(err);
      return res.status(500).json({ error: "Error de verificación." });
    }
  };

  public verifyPhone = async (req: Request, res: Response) => {
    const { telefono, code } = req.body;
    if (!telefono || !code) return res.status(400).json({ error: "Faltan datos." });

    try {
      const result = await this.authExternoService.verifyUserPhone(telefono, code);
      if (result.valid) {
        return res.status(200).json({ message: "Teléfono verificado correctamente." });
      } else {
        return res.status(400).json({ message: result.message || "Código inválido." });
      }
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Error de verificación." });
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

  public requestSmsRecovery = async (req: Request, res: Response) => {
    try {
      const { telefono } = req.body;
      if (!telefono) return res.status(400).json({ message: "Teléfono requerido." });

      const ip = (req.headers['x-forwarded-for'] as string) || req.ip;
      const userAgent = req.headers['user-agent'];

      const result = await this.authExternoService.recuperarClaveSMS(telefono, { ip, userAgent });
      return res.status(200).json(result);
    } catch (error) {
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      console.error(error);
      return res.status(500).json({ message: "Error al solicitar recuperación por SMS." });
    }
  };

  public verifySmsRecovery = async (req: Request, res: Response) => {
    try {
      const { telefono, code } = req.body;
      if (!telefono || !code) return res.status(400).json({ message: "Datos incompletos." });

      const result = await this.authExternoService.verificarCodigoRecuperacionSMS(telefono, code);
      return res.status(200).json(result);
    } catch (error) {
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      return res.status(500).json({ message: "Error al verificar código." });
    }
  };

  public resetPasswordSms = async (req: Request, res: Response) => {
    try {
      const { token, nuevaClave } = req.body;
      if (!token || !nuevaClave) return res.status(400).json({ message: "Datos incompletos." });

      const result = await this.authExternoService.cambiarClaveToken(token, nuevaClave);
      return res.status(200).json(result);
    } catch (error) {
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      return res.status(500).json({ message: "Error al restablecer contraseña." });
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

      try {
        WssService.instance.sendMessage('permissions-updated', {
          type: 'update',
          id: userId
        });
      } catch (e) {
        console.error('Error sending WS message:', e);
      }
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

      try {
        WssService.instance.sendMessage('permissions-updated', {
          type: 'update',
          id: userId
        });
      } catch (e) {
        console.error('Error sending WS message:', e);
      }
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

      try {
        WssService.instance.sendMessage('permissions-updated', {
          type: 'update',
          id: userId,
          roleId: rolId
        });
      } catch (e) {
        console.error('Error sending WS message:', e);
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

      try {
        WssService.instance.sendMessage('permissions-updated', {
          type: 'update',
          id: userId
        });
      } catch (e) {
        console.error('Error sending WS message:', e);
      }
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

  public recuperarClaveCustom = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ message: "El correo electrónico es requerido." });
      }

      const { firebaseAdmin } = await import("../../../config/firebase.config");
      const link = await firebaseAdmin.auth().generatePasswordResetLink(email);

      const urlObj = new URL(link);
      const oobCode = urlObj.searchParams.get("oobCode");

      const frontendUrl = req.headers.origin || process.env.FRONTEND_URL || "http://localhost:5173";
      const customLink = `${frontendUrl}/auth/reset-password?oobCode=${oobCode}`;

      const { EmailService } = await import("../../services/email.services");
      const emailService = new EmailService();
      const path = await import("path");

      const htmlBody = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f7fafc; color: #2d3748; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0; }
            .header { background-color: #025205; padding: 30px 20px; text-align: center; } /* brand.500 */
            .logo { max-width: 100px; margin-bottom: 10px; height: auto; }
            .content { padding: 40px; text-align: center; }
            .button { display: inline-block; background-color: #025205; color: #ffffff !important; padding: 18px 36px; text-decoration: none; border-radius: 8px; font-weight: 700; margin-top: 30px; transition: background-color 0.2s; font-size: 18px; letter-spacing: 0.5px; }
            .button:hover { background-color: #025905; } /* brand.600 */
            .footer { background-color: #f7fafc; padding: 30px; text-align: center; font-size: 12px; color: #718096; border-top: 1px solid #e2e8f0; }
            h1 { margin: 0; color: white; font-size: 24px; font-weight: 600; margin-top: 10px; }
            p { color: #4a5568; line-height: 1.8; font-size: 16px; margin-bottom: 15px; }
            .highlight { color: #025205; font-weight: 700; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <img src="cid:logoLaCarreta" alt="La Carreta Logo" class="logo" />
              <h1>Recuperación de Contraseña</h1>
            </div>
            <div class="content">
              <p>Hola,</p>
              <p>Hemos recibido una solicitud para restablecer la contraseña de tu cuenta en <span class="highlight">La Carreta</span>.</p>
              <p>Para continuar con el proceso y crear una nueva contraseña, por favor haz clic en el siguiente botón:</p>
              <a href="${customLink}" class="button">Restablecer Contraseña</a>
              <p style="margin-top: 40px; font-size: 14px; color: #718096;">Si no solicitaste este cambio, puedes ignorar este correo de forma segura. Tu cuenta sigue protegida.</p>
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} La Carreta - Popoyán S.A. Todos los derechos reservados.</p>
              <p>Este es un mensaje automático, por favor no respondas a este correo.</p>
            </div>
          </div>
        </body>
        </html>
      `;

      const logoPath = path.join(__dirname, `../../../../public/images/logo.png`);

      const sent = await emailService.sendEmail({
        to: email,
        subject: "Restablece tu contraseña - La Carreta",
        htmlBody: htmlBody,
        textBody: `Hola, hemos recibido una solicitud para restablecer tu contraseña. Haz clic en el siguiente enlace para continuar: ${customLink}`,
        attachments: [
          {
            filename: 'logo.png',
            path: logoPath,
            cid: 'logoLaCarreta'
          }
        ]
      });

      if (!sent) {
        throw new Error("No se pudo enviar el correo electrónico.");
      }

      res.status(200).json({ message: "Correo de recuperación enviado exitosamente." });

    } catch (error: any) {
      console.error("Error en recuperarClaveCustom:", error);
      let message = "Error al procesar la solicitud.";
      if (error.code === 'auth/user-not-found') {
        message = "No existe una cuenta asociada a este correo electrónico.";
      } else if (error.code === 'auth/invalid-email') {
        message = "El correo electrónico no es válido.";
      }
      res.status(500).json({ message });
    }
  };
  public actualizarUsuario = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "ID de usuario inválido" });
    }
    try {
      const usuario = await this.authExternoService.actualizarUsuario(id, req.body);

      try {
        WssService.instance.sendMessage('permissions-updated', {
          type: 'update',
          id: id
        });
      } catch (e) {
        console.error('Error sending WS message:', e);
      }

      return res.status(200).json({ message: "Usuario actualizado correctamente", usuario });
    } catch (error) {
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      console.error("Error al actualizar usuario:", error);
      return res.status(500).json({ message: "Error interno al actualizar usuario" });
    }
  };

  public getUsuarioById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "ID de usuario inválido" });
    }
    try {
      const usuario = await this.authExternoService.obtenerUsuarioPorId(id);
      return res.status(200).json({ usuario });
    } catch (error) {
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      console.error("Error al obtener usuario:", error);
      return res.status(500).json({ message: "Error interno al obtener usuario" });
    }
  };

  public sincronizarVerificacion = async (req: Request, res: Response) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "El email es requerido" });
    }
    try {
      const result = await this.authExternoService.sincronizarVerificacion(email);
      return res.status(200).json({
        message: "Verificación sincronizada correctamente",
        trustToken: result.trustToken,
        userId: result.userId,
        email: result.email,
      });
    } catch (error) {
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      console.error("Error al sincronizar verificación:", error);
      return res.status(500).json({ message: "Error interno al sincronizar verificación" });
    }
  };
}
