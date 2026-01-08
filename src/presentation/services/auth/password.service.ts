import { firebaseAdmin } from "../../../config/firebase.config";
import { CustomError } from "../../../domain/errors/custom.error";
import { EmailService } from "../../services/email.services";
import { prisma } from "../../../data/postgres";
import { bcrypAdapter } from "../../../config/bcrypt.adapter";
import { RecuperarClaveDto } from "../../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import twilio from "twilio";
import { envs } from "../../../config/envs";
import { JWTGenerator } from "../../../config/jwt.adapter";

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

    public async recuperarClaveSMS(telefono: string) {
        try {
            let usuario = await prisma.usuario.findFirst({
                where: { telefono: telefono }
            });

            if (!usuario) {
                // Fuzzy search logic
                const cleanPhone = telefono.replace(/\s/g, '');
                const isNumeric = /^\d+$/.test(cleanPhone);

                if (isNumeric) {
                    const countries = await prisma.pais.findMany({
                        where: { estaActivo: true, dialCode: { not: null } },
                        select: { dialCode: true }
                    });

                    for (const country of countries) {
                        if (!country.dialCode) continue;
                        const prefix = country.dialCode.startsWith('+') ? country.dialCode : `+${country.dialCode}`;
                        const potentialPhone = `${prefix}${cleanPhone}`;

                        usuario = await prisma.usuario.findFirst({ where: { telefono: potentialPhone } });
                        if (usuario) break;
                    }
                }
            }

            if (!usuario) {
                throw CustomError.badRequest("El número de teléfono no está registrado.");
            }

            const code = Math.floor(100000 + Math.random() * 900000).toString();

            await prisma.usuario.update({
                where: { id: usuario.id },
                data: {
                    otpCode: code,
                    otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000)
                }
            });

            let domain = "app.lacarreta.com.gt";
            // Force domain for WebOTP consistency
            /* try {
                if (process.env.FRONTEND_URL) {
                    const url = new URL(process.env.FRONTEND_URL);
                    domain = url.hostname;
                }
            } catch (e) { } */

            const body = `Tu código de recuperación para La Carreta es: ${code}.\n\n@${domain} #${code}`;

            const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
            const messageOptions: any = {
                body: body,
                to: usuario.telefono || telefono // Use stored phone if available to ensure correct format
            };

            if (process.env.TWILIO_MESSAGING_SERVICE_SID) {
                messageOptions.messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;
            }
            if (process.env.TWILIO_SENDER_ID) {
                messageOptions.from = process.env.TWILIO_SENDER_ID;
            } else if (!process.env.TWILIO_MESSAGING_SERVICE_SID) {
                messageOptions.from = process.env.TWILIO_PHONE_NUMBER;
            }

            await client.messages.create(messageOptions);

            return { message: "Código enviado exitosamente", maskedPhone: (usuario.telefono || telefono).slice(-4) };

        } catch (error) {
            console.error("Error recuperarClaveSMS:", error);
            if (error instanceof CustomError) throw error;
            throw CustomError.internalServer("Error al enviar el código de recuperación.");
        }
    }

    public async verificarCodigoRecuperacionSMS(telefono: string, code: string) {
        let usuario = await prisma.usuario.findFirst({ where: { telefono } });

        if (!usuario) {
            // Fuzzy search logic
            const cleanPhone = telefono.replace(/\s/g, '');
            const isNumeric = /^\d+$/.test(cleanPhone);

            if (isNumeric) {
                const countries = await prisma.pais.findMany({
                    where: { estaActivo: true, dialCode: { not: null } },
                    select: { dialCode: true }
                });

                for (const country of countries) {
                    if (!country.dialCode) continue;
                    const prefix = country.dialCode.startsWith('+') ? country.dialCode : `+${country.dialCode}`;
                    const potentialPhone = `${prefix}${cleanPhone}`;

                    usuario = await prisma.usuario.findFirst({ where: { telefono: potentialPhone } });
                    if (usuario) break;
                }
            }
        }

        if (!usuario) throw CustomError.badRequest("Usuario no encontrado.");

        const isValid = usuario.otpCode === code && usuario.otpExpiresAt && usuario.otpExpiresAt > new Date();

        if (!isValid) {
            throw CustomError.badRequest("Código de verificación inválido o expirado.");
        }

        const resetToken = JWTGenerator.generateToken(
            { sub: String(usuario.id), scope: 'password_reset' },
            "trustToken",
            { expiresIn: '10m' }
        );

        await prisma.usuario.update({
            where: { id: usuario.id },
            data: { otpCode: null, otpExpiresAt: null }
        });

        return { token: resetToken };
    }

    public async cambiarClaveToken(token: string, nuevaClave: string) {
        try {
            const payload = await JWTGenerator.validateToken<{ sub: string, scope?: string }>(token, 'trustToken');

            if (!payload || payload.scope !== 'password_reset') {
                throw CustomError.badRequest("Token de recuperación inválido o expirado.");
            }

            const userId = Number(payload.sub);
            const usuario = await prisma.usuario.findUnique({ where: { id: userId } });

            if (!usuario) throw CustomError.badRequest("Usuario no existe.");

            const hashedPassword = bcrypAdapter.hash(nuevaClave);

            await prisma.usuario.update({
                where: { id: userId },
                data: {
                    contrasena: hashedPassword,
                    actualizadoEl: new Date()
                }
            });

            if (usuario.firebase_uid) {
                try {
                    await firebaseAdmin.auth().updateUser(usuario.firebase_uid, {
                        password: nuevaClave
                    });
                } catch (e) {
                    console.warn("Failed to update Firebase password during SMS reset", e);
                    // Don't throw, let local update persist
                }
            }

            return { success: true, message: "Contraseña actualizada correctamente" };

        } catch (error) {
            console.error("Error cambiarClaveToken:", error);
            throw CustomError.badRequest("Error al cambiar la contraseña. El token puede haber expirado.");
        }
    }
}
