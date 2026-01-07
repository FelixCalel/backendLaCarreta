import { firebaseAdmin } from "../../../config/firebase.config";
import { CustomError } from "../../../domain/errors/custom.error";
import { EmailService } from "../../services/email.services";
import { prisma } from "../../../data/postgres";
import { bcrypAdapter } from "../../../config/bcrypt.adapter";
import { RecuperarClaveDto } from "../../../domain/dtos/socios/auth_externos/recuperar_clave.dto";

export class PasswordService {
    constructor(
        private readonly emailServices: EmailService,
    ) { }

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
}
