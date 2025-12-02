import { firebaseAdmin } from "../../config/firebase.config";
import { envs } from "../../config/envs";
import { JWTGenerator } from "../../config/jwt.adapter";
import { RegistroUsuarioDto } from "../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { CustomError } from "../../domain/errors/custom.error";
import { LoginUsuarioDto } from "../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { EmailService } from "../services/email.services";
import { UsuarioRepositoryImpl } from "../../infrastructure/repositories/usuario.repository.impl";
import { prisma } from "../../data/postgres";
import { bcrypAdapter } from "../../config/bcrypt.adapter";
import { BuscarUsuariosDto } from "../../domain/dtos/socios/auth_externos/buscar-usuario.dto";
import * as path from "path";

export class AuthExternoService {
  constructor(
    readonly emailServices: EmailService,
    readonly usuarioRepository: UsuarioRepositoryImpl
  ) { }

  public async registroUsuario(dto: RegistroUsuarioDto, frontendUrl: string = "http://localhost:5173") {
    if (!dto.paisId)
      throw CustomError.badRequest("El campo paisId es requerido.");
    if (!dto.correo && !dto.telefono)
      throw CustomError.badRequest("Debe proporcionar correo o teléfono.");
    if (dto.correo) {
      const dup = await prisma.usuario.findFirst({
        where: { correo: dto.correo },
      });
      if (dup) throw CustomError.badRequest("El correo ya existe");
    }

    const hashed = bcrypAdapter.hash(dto.contrasena);

    try {
      let userRecord;
      if (dto.correo) {
        userRecord = await firebaseAdmin.auth().createUser({
          email: dto.correo,
          password: dto.contrasena,
          displayName: `${dto.nombre} ${dto.apellido}`,
        });
        await this.enviarCorreoVerificacion(userRecord.email!, frontendUrl);
      } else {
        userRecord = await firebaseAdmin.auth().createUser({
          phoneNumber: dto.telefono!,
          password: dto.contrasena,
          displayName: `${dto.nombre} ${dto.apellido}`,
        });
      }

      const usuario = await prisma.usuario.create({
        data: {
          nombre: dto.nombre,
          apellido: dto.apellido,
          correo: dto.correo ?? undefined,
          telefono: dto.telefono ?? undefined,
          contrasena: hashed,
          estaActivo: dto.estaActivo,
          correoValidado: dto.correo ? false : true,
          firebase_uid: userRecord.uid,
          paisId: Number(dto.paisId),
          roleId: dto.roleId ?? 2,
        },
      });

      const { contrasena, ...rest } = usuario;
      return { usuario: rest, token: "" };
    } catch (e) {
      console.error("registroUsuario error:", e);
      throw CustomError.internalServer("Error al registrar el usuario.");
    }
  }

  // ... (login method remains unchanged) ...



  public async login(loginUsuarioDto: LoginUsuarioDto) {
    try {
      const userRecord = await firebaseAdmin
        .auth()
        .getUserByEmail(loginUsuarioDto.correo);

      if (!userRecord.emailVerified) {
        throw CustomError.badRequest(
          "Por favor verifica tu correo antes de iniciar sesión."
        );
      }

      let usuario = await prisma.usuario.findFirst({
        where: { firebase_uid: userRecord.uid },
      });

      if (!usuario) {
        throw CustomError.badRequest(
          "Este correo no está registrado en el sistema. Por favor regístrate o crea una cuenta."
        );
      }

      // Sincronizar estado de validación y activo si ya verificó en Firebase
      if (userRecord.emailVerified && (!usuario.correoValidado || !usuario.estaActivo)) {
        usuario = await prisma.usuario.update({
          where: { id: usuario.id },
          data: {
            correoValidado: true,
            estaActivo: true,
            actualizadoEl: new Date()
          }
        });
      }

      const firebaseToken = await firebaseAdmin
        .auth()
        .createCustomToken(userRecord.uid);

      const payload = {
        sub: String(usuario.id),
        email: usuario.correo,
        roleId: usuario.roleId,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
      };
      const jwt = JWTGenerator.generateToken(payload, "accessToken", {
        expiresIn: `${envs.ACCESS_TOKEN_EXPIRES_IN}m`,
      });

      const { contrasena, ...usuarioDatos } = usuario;
      return { usuario: usuarioDatos, token: jwt, firebaseToken };
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.badRequest("Error al iniciar sesión.");
    }
  }

  public async obtenerDatosPorCorreo(email: string) {
    const usuario = await prisma.usuario.findFirst({
      where: { correo: email },
      include: {
        rutas: {
          where: { estaActivo: true },
          select: { id: true, nombre: true },
        },
      },
    });

    if (!usuario) return null;

    const { contrasena, ...usuarioSinPass } = usuario;
    return usuarioSinPass;
  }

  public async cambio_clave_email(data: { correo: string }) {
    try {
      const usuario = await prisma.usuario.findFirst({
        where: { correo: data.correo },
      });

      if (!usuario) {
        throw CustomError.badRequest("El correo no existe en el sistema");
      }

      const actionCodeSettings = {
        url: "http://localhost:3000/auth/password-reset-success",
        handleCodeInApp: true,
      };

      const resetLink = await firebaseAdmin
        .auth()
        .generatePasswordResetLink(data.correo, actionCodeSettings);

      const html = `
            <h1>Recuperación de contraseña</h1>
            <p>Has solicitado cambiar tu contraseña.</p>
            <p>Haz clic en el siguiente enlace para cambiar tu contraseña:</p>
            <a href="${resetLink}">Cambiar contraseña</a>
            <p>Si no solicitaste este cambio, ignora este correo.</p>
          `;

      await this.emailServices.sendEmail({
        to: data.correo,
        subject: "Recuperación de contraseña",
        htmlBody: html,
      });

      return true;
    } catch (error) {
      console.error("Error:", error);
      throw CustomError.internalServer("Error al procesar la solicitud");
    }
  }

  public async verificarCambioContrasena(email: string): Promise<boolean> {
    try {
      const userRecord = await firebaseAdmin.auth().getUserByEmail(email);
      const usuario = await prisma.usuario.findFirst({
        where: { firebase_uid: userRecord.uid },
      });

      if (!usuario) {
        throw CustomError.badRequest("Usuario no encontrado");
      }

      const ultimaActualizacion = usuario.actualizadoEl;
      const ahora = new Date();
      const diferenciaEnMinutos =
        (ahora.getTime() - ultimaActualizacion.getTime()) / (1000 * 60);

      return diferenciaEnMinutos < 5;
    } catch (error) {
      console.error("Error al verificar cambio de contraseña:", error);
      return false;
    }
  }

  public async sincronizarContrasena(correo: string) {
    try {
      const userRecord = await firebaseAdmin.auth().getUserByEmail(correo);

      const usuario = await prisma.usuario.findFirst({
        where: { firebase_uid: userRecord.uid },
      });

      if (!usuario) {
        throw CustomError.badRequest(
          "Usuario no encontrado en la base de datos local"
        );
      }

      const customToken = await firebaseAdmin
        .auth()
        .createCustomToken(userRecord.uid);

      const hashedPassword = bcrypAdapter.hash(customToken);

      await prisma.usuario.update({
        where: { firebase_uid: userRecord.uid },
        data: {
          contrasena: hashedPassword,
          actualizadoEl: new Date(),
        },
      });

      return {
        message: "Contraseña sincronizada exitosamente",
        success: true,
      };
    } catch (error) {
      console.error("Error al sincronizar la contraseña:", error);
      throw CustomError.internalServer("Error al sincronizar la contraseña");
    }
  }

  public async asignarRutasAUsuario(userId: number, rutaId: number[]) {
    try {
      const usuarioExiste = await prisma.usuario.findUnique({
        where: { id: userId },
      });
      if (!usuarioExiste) {
        throw new Error("El usuario no existe");
      }

      const usuarioActualizado = await prisma.usuario.update({
        where: { id: userId },
        data: {
          rutas: {
            set: rutaId.map((rutaId) => ({ id: rutaId })),
          },
        },
        include: { rutas: true },
      });

      return usuarioActualizado;
    } catch (error) {
      console.error("Error al asignar las rutas al usuario:", error);
      throw new Error("Error al asignar las rutas al usuario.");
    }
  }

  public async desasignarRutasDeUsuario(userId: number, rutaId: number[]) {
    try {
      const usuarioExiste = await prisma.usuario.findUnique({
        where: { id: userId },
      });
      if (!usuarioExiste) {
        throw new Error("El usuario no existe");
      }

      const usuarioActualizado = await prisma.usuario.update({
        where: { id: userId },
        data: {
          rutas: {
            disconnect: rutaId.map((id) => ({ id })),
          },
        },
        include: { rutas: true },
      });

      return usuarioActualizado;
    } catch (error) {
      console.error("Error al desasignar las rutas al usuario:", error);
      throw new Error("Error al desasignar las rutas al usuario.");
    }
  }

  public async cambio_clave(recuperarClaveDto: RecuperarClaveDto) {
    try {
      if (!recuperarClaveDto.correo || !recuperarClaveDto.clave) {
        throw CustomError.badRequest(
          "Correo y nueva contraseña son requeridos"
        );
      }

      const userRecord = await firebaseAdmin
        .auth()
        .getUserByEmail(recuperarClaveDto.correo);

      await firebaseAdmin.auth().updateUser(userRecord.uid, {
        password: recuperarClaveDto.clave,
      });

      const hashedPassword = bcrypAdapter.hash(recuperarClaveDto.clave);

      await prisma.usuario.update({
        where: { firebase_uid: userRecord.uid },
        data: {
          contrasena: hashedPassword,
          actualizadoEl: new Date(),
        },
      });

      return true;
    } catch (error) {
      console.error("Error al cambiar la contraseña:", error);
      throw CustomError.internalServer("Error al cambiar la contraseña");
    }
  }

  public async lista_usuarios(buscarUsuariosDto: BuscarUsuariosDto) {
    const usuarios = await prisma.usuario.findMany({
      where: {
        /* condiciones según buscarUsuariosDto */
      },
      //skip: (buscarUsuariosDto.page - 1) * buscarUsuariosDto.limit,
      //take: buscarUsuariosDto.limit,
      include: {
        rutas: true,
      },
    });

    const total = await prisma.usuario.count({
      where: {
        /* condiciones según buscarUsuariosDto */
      },
    });
    const page = buscarUsuariosDto.page;
    const limit = buscarUsuariosDto.limit;

    return { usuarios, total, page, limit };
  }

  private async enviarCorreoVerificacion(email: string, frontendUrl: string) {
    const link = await firebaseAdmin
      .auth()
      .generateEmailVerificationLink(email);

    // Extraer oobCode y crear link personalizado
    const urlObj = new URL(link);
    const oobCode = urlObj.searchParams.get("oobCode");

    // Usar la URL del frontend proporcionada
    const customLink = `${frontendUrl}/auth/verify-email?oobCode=${oobCode}`;

    const html = `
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
          <h1>Verificación de Correo</h1>
        </div>
        <div class="content">
          <p>Hola,</p>
          <p>Gracias por registrarte en <span class="highlight">La Carreta</span>.</p>
          <p>Para completar tu registro y acceder a todas las funciones, por favor verifica tu correo electrónico haciendo clic en el siguiente botón:</p>
          <a href="${customLink}" class="button">Verificar mi Correo</a>
          <p style="margin-top: 40px; font-size: 14px; color: #718096;">Si no has solicitado este correo, puedes ignorarlo de forma segura.</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} La Carreta - Popoyán S.A. Todos los derechos reservados.</p>
          <p>Este es un mensaje automático, por favor no respondas a este correo.</p>
        </div>
      </div>
    </body>
    </html>
    `;

    // Ruta al logo en el frontend
    const logoPath = path.join(__dirname, `../../../../${envs.FRONTEND_FOLDER_NAME}/public/images/logo.png`);

    await this.emailServices.sendEmail({
      to: email,
      subject: "Verifica tu correo electrónico - La Carreta",
      htmlBody: html,
      textBody: `Hola, gracias por registrarte en La Carreta. Por favor verifica tu correo electrónico en el siguiente enlace: ${customLink}`,
      attachments: [
        {
          filename: "logo.png",
          path: logoPath,
          cid: "logoLaCarreta",
        },
      ],
    });
  }

  public async actualizarEstadoUsuario(id: number, estaActivo: boolean) {
    try {
      const usuario = await prisma.usuario.findUnique({ where: { id } });
      if (!usuario) {
        throw new Error("Usuario no encontrado");
      }

      const usuarioActualizado = await prisma.usuario.update({
        where: { id },
        data: { estaActivo, actualizadoEl: new Date() },
      });

      return usuarioActualizado;
    } catch (error) {
      console.error("Error al actualizar el estado del usuario:", error);
      throw new Error("Error al actualizar el estado del usuario");
    }
  }

  public async actualizarRolDeUsuario(userId: number, rolId: number) {
    try {
      const usuarioActualizado =
        await this.usuarioRepository.actualizarRolUsuario(userId, rolId);
      return usuarioActualizado;
    } catch (error) {
      console.error("Error al actualizar el rol del usuario:", error);
      throw new Error("Error al actualizar el rol");
    }
  }

  public async validateEmail(token: string): Promise<void> {
    try {
      const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
      const uid = decodedToken.uid;

      const userRecord = await firebaseAdmin.auth().getUser(uid);
      if (userRecord.emailVerified) {
        throw CustomError.badRequest(
          "El correo electrónico ya ha sido verificado."
        );
      }

      await firebaseAdmin.auth().updateUser(uid, {
        emailVerified: true,
      });

      await prisma.usuario.update({
        where: { firebase_uid: uid },
        data: {
          correoValidado: true,
          estaActivo: true,
          actualizadoEl: new Date(),
        },
      });
    } catch (error) {
      if (
        error instanceof Error &&
        (error as any).code === "auth/argument-error"
      ) {
        throw CustomError.badRequest("Token inválido o expirado.");
      }
      throw CustomError.internalServer(
        "Error al validar el correo electrónico."
      );
    }
  }

  public async sincronizarVerificacion(email: string): Promise<void> {
    try {
      const userRecord = await firebaseAdmin.auth().getUserByEmail(email);

      if (!userRecord.emailVerified) {
        throw CustomError.badRequest("El correo no ha sido verificado en Firebase.");
      }

      const usuario = await prisma.usuario.findFirst({
        where: { correo: email },
      });

      if (!usuario) {
        throw CustomError.notFound("Usuario no encontrado en el sistema.");
      }

      if (!usuario.correoValidado) {
        await prisma.usuario.update({
          where: { id: usuario.id },
          data: {
            correoValidado: true,
            estaActivo: true,
            actualizadoEl: new Date(),
          },
        });
      }
    } catch (error) {
      console.error("Error al sincronizar verificación:", error);
      if (error instanceof CustomError) throw error;
      throw CustomError.internalServer("Error al sincronizar la verificación del correo.");
    }
  }

  public async exchangeFirebaseToken(firebaseToken: string) {
    try {
      try {
        const parts = (firebaseToken || "").split(".");
        if (parts.length === 3) {
          const payload = JSON.parse(
            Buffer.from(parts[1], "base64").toString("utf8")
          );
          const now = Math.floor(Date.now() / 1000);
          console.log("[exchangeFirebaseToken] token aud/iss/email:", {
            aud: payload?.aud,
            iss: payload?.iss,
            email: payload?.email,
          });
          console.log("[exchangeFirebaseToken] token iat/exp/now (epoch):", {
            iat: payload?.iat,
            exp: payload?.exp,
            now,
            skewSeconds: now - (payload?.iat || now),
            expiresIn: (payload?.exp || now) - now,
          });
        }
      } catch { }

      console.log(
        "[exchangeFirebaseToken] Verificando ID token con projectId:",
        envs.FIREBASE_PROJECT_ID
      );
      let decodedToken: any;
      try {
        decodedToken = await firebaseAdmin.auth().verifyIdToken(firebaseToken);
      } catch (e: any) {
        console.error("[exchangeFirebaseToken] verifyIdToken falló:", {
          code: e?.code,
          message: e?.message,
        });
        if (e?.code === "auth/id-token-expired") {
          throw CustomError.unauthorized("auth/id-token-expired");
        }
        if (e?.code === "auth/argument-error") {
          throw CustomError.unauthorized("auth/argument-error");
        }
        throw CustomError.unauthorized("invalid-id-token");
      }

      if (!decodedToken.email) {
        throw CustomError.badRequest("El token de Firebase no contiene email");
      }

      const decodedEmail = (decodedToken.email || "").trim().toLowerCase();
      console.log("[exchangeFirebaseToken] decoded email:", decodedEmail);
      let usuario = await prisma.usuario.findFirst({
        where: {
          correo: { equals: decodedEmail, mode: "insensitive" },
          estaActivo: true,
        },
      });
      console.log(
        "[exchangeFirebaseToken] usuario DB por correo:",
        usuario
          ? {
            id: usuario.id,
            correo: usuario.correo,
            estaActivo: usuario.estaActivo,
          }
          : null
      );

      if (!usuario && decodedToken.uid) {
        usuario = await prisma.usuario.findFirst({
          where: { firebase_uid: decodedToken.uid, estaActivo: true },
        });
        console.log(
          "[exchangeFirebaseToken] usuario DB por uid:",
          usuario
            ? {
              id: usuario.id,
              correo: usuario.correo,
              estaActivo: usuario.estaActivo,
            }
            : null
        );
      }

      if (!usuario) {
        throw CustomError.notFound("Usuario no encontrado o inactivo");
      }

      let signToken: (
        u: any
      ) => Promise<{ access_token: string; refresh_token: string }>;
      try {
        ({ signToken } = await import("./user.service"));
      } catch (e: any) {
        console.error(
          "[exchangeFirebaseToken] Error importando user.service (posible problema con llaves JWT o rutas):",
          {
            message: e?.message,
          }
        );
        throw CustomError.internalServer(
          "Error al preparar emisión de tokens (revisar llaves JWT en el servidor)"
        );
      }

      const tokens = await signToken(usuario);

      const rows = await prisma.asignar_role_modulo_opcion_permiso.findMany({
        where: { role_id: usuario.roleId },
        include: {
          modulo: { select: { id: true, nombre: true, ruta: true } },
          opcion: { select: { id: true, nombre: true, ruta: true } },
          permiso: { select: { id: true, nombre: true } },
        },
      });

      const dedup = <T, K extends keyof T>(arr: T[], key: K) => {
        const seen = new Set<any>();
        return arr.filter((item) => {
          const v = (item as any)[key];
          if (seen.has(v)) return false;
          seen.add(v);
          return true;
        });
      };

      const modules = dedup(
        rows.filter((r) => r.modulo?.ruta).map((r) => r.modulo!),
        "id"
      );

      const options = dedup(
        rows.filter((r) => r.opcion?.ruta).map((r) => r.opcion!),
        "id"
      );

      const perms = Array.from(
        new Set(rows.map((r) => r.permiso?.nombre).filter(Boolean))
      ) as string[];

      const allRoutes = [
        ...modules.map((m) => m.ruta).filter(Boolean),
        ...options.map((o) => o.ruta).filter(Boolean),
      ] as string[];

      const routes = Array.from(
        new Set(
          allRoutes.map((ruta) => {
            const parts = ruta.split("/").filter(Boolean);
            return parts.length > 0 ? `/${parts[0]}` : ruta;
          })
        )
      );

      // Determinar acceso admin dinámicamente:
      // - Si el usuario tiene rutas que contienen "/admin" en módulos u opciones
      // - O si el roleId está entre 1-10 (roles de sistema con acceso admin)
      const hasAdminRoutes = allRoutes.some(
        (ruta) =>
          ruta.toLowerCase().includes("/admin") ||
          ruta.toLowerCase().startsWith("admin")
      );

      // Por convención: roleIds 1-10 son roles administrativos del sistema
      // Esto permite que nuevos roles creados desde la BD no tengan acceso admin por defecto
      const isSystemAdminRole = usuario.roleId >= 1 && usuario.roleId <= 10;

      const hasAdminAccess = hasAdminRoutes || isSystemAdminRole;

      const permissions = { modules, options, perms, routes, hasAdminAccess };

      return { ...tokens, permissions };
    } catch (error) {
      console.error("Error al intercambiar token de Firebase:", error);
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer(
        "Error al intercambiar token de Firebase"
      );
    }
  }
  public async actualizarUsuario(id: number, data: any) {
    try {
      if (data.telefono === "") {
        data.telefono = null;
      }
      const usuarioActualizado = await this.usuarioRepository.actualizarUsuario(id, data);
      if (!usuarioActualizado) {
        throw CustomError.notFound("Usuario no encontrado");
      }
      const { contrasena, ...rest } = usuarioActualizado;
      return rest;
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      console.error("Error al actualizar usuario:", error);
      throw CustomError.internalServer("Error al actualizar usuario");
    }
  }

  public async obtenerUsuarioPorId(id: number) {
    try {
      const usuario = await this.usuarioRepository.getUsuarioById(id);
      if (!usuario) {
        throw CustomError.notFound("Usuario no encontrado");
      }
      const { contrasena, ...rest } = usuario;
      return rest;
    } catch (error) {
      console.error("Error al obtener usuario:", error);
      throw CustomError.internalServer("Error al obtener usuario");
    }
  }
}
