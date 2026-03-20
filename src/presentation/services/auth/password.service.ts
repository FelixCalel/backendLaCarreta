import { CustomError } from "../../../domain/errors/custom.error";
import { EmailService } from "../../services/email.services";
import { prisma } from "../../../data/postgres";
import { bcrypAdapter } from "../../../config/bcrypt.adapter";
import { RecuperarClaveDto } from "../../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { envs } from "../../../config/envs";
import { JWTGenerator } from "../../../config/jwt.adapter";
import { buildOtpSmsBody, sendSms } from "../../../config/sms.service";
import * as path from "path";
import { existsSync } from "fs";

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

            const token = JWTGenerator.generateToken(
                {
                    sub: String(usuario.id),
                    scope: 'password_reset_email',
                    email: data.correo,
                },
                'trustToken',
                { expiresIn: '30m' }
            );
            const resetLink = `${envs.FRONTEND_URL}/auth/reset-password?oobCode=${encodeURIComponent(token)}`;

            const html = `
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <style>
                                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f7fafc; color: #2d3748; margin: 0; padding: 0; }
                                .container { max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0; }
                                .header { background-color: #025205; padding: 18px 16px; text-align: center; }
                                .logo { max-width: 84px; margin-bottom: 6px; height: auto; }
                                .content { padding: 40px; text-align: center; }
                                .button { display: inline-block; background-color: #025205; color: #ffffff !important; padding: 18px 36px; text-decoration: none; border-radius: 8px; font-weight: 700; margin-top: 30px; transition: background-color 0.2s; font-size: 18px; letter-spacing: 0.5px; }
                                .button:hover { background-color: #025905; }
                                .footer { background-color: #f7fafc; padding: 30px; text-align: center; font-size: 12px; color: #718096; border-top: 1px solid #e2e8f0; }
                                h1 { margin: 0; color: white; font-size: 20px; font-weight: 600; margin-top: 6px; }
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
                                    <a href="${resetLink}" class="button">Restablecer Contraseña</a>
                                    <p style="margin-top: 40px; font-size: 14px; color: #718096;">Este enlace expira en 30 minutos. Si no solicitaste este cambio, puedes ignorar este correo.</p>
                                </div>
                                <div class="footer">
                                    <p>&copy; ${new Date().getFullYear()} La Carreta - Popoyán S.A. Todos los derechos reservados.</p>
                                    <p>Este es un mensaje automático, por favor no respondas a este correo.</p>
                                </div>
                            </div>
                        </body>
                        </html>
                    `;

            const logoCandidates = [
                path.resolve(process.cwd(), '../frontendlacarreta/public/images/logo.png'),
                path.resolve(process.cwd(), 'public/images/logo.png'),
            ];
            const logoPath = logoCandidates.find((candidate) => existsSync(candidate));

            await this.emailServices.sendEmail({
                to: data.correo,
                subject: "Recuperación de contraseña - La Carreta",
                htmlBody: html,
                textBody: `Hola, recibimos una solicitud para restablecer tu contraseña. Usa este enlace para continuar: ${resetLink}`,
                attachments: logoPath
                    ? [
                        {
                            filename: "logo.png",
                            path: logoPath,
                            cid: "logoLaCarreta",
                        },
                    ]
                    : [],
            });

            return true;
        } catch (error) {
            console.error("Error:", error);
            throw CustomError.internalServer("Error al procesar la solicitud");
        }
    }

    public async verificarCambioContrasena(email: string): Promise<boolean> {
        try {
            const usuario = await prisma.usuario.findFirst({
                where: { correo: email },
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
            const usuario = await prisma.usuario.findFirst({
                where: { correo },
            });

            if (!usuario) {
                throw CustomError.badRequest(
                    "Usuario no encontrado en la base de datos local"
                );
            }

            const tempToken = JWTGenerator.generateToken(
                { sub: String(usuario.id), scope: 'password_sync' },
                'trustToken',
                { expiresIn: '10m' }
            );

            const hashedPassword = bcrypAdapter.hash(tempToken);

            await prisma.usuario.update({
                where: { id: usuario.id },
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
            if (!recuperarClaveDto.clave || !recuperarClaveDto.token) {
                throw CustomError.badRequest(
                    "Token y nueva contraseña son requeridos"
                );
            }

            const payload = await JWTGenerator.validateToken<{ sub: string, scope?: string, email?: string }>(
                recuperarClaveDto.token,
                'trustToken'
            );

            if (!payload || payload.scope !== 'password_reset_email') {
                throw CustomError.badRequest('Token inválido o expirado.');
            }

            const userId = Number(payload.sub);
            const usuario = await prisma.usuario.findUnique({ where: { id: userId } });
            if (!usuario) {
                throw CustomError.badRequest('Usuario no encontrado');
            }

            if (payload.email && usuario.correo?.toLowerCase() !== payload.email.toLowerCase()) {
                throw CustomError.badRequest('El token no coincide con el usuario.');
            }

            const hashedPassword = bcrypAdapter.hash(recuperarClaveDto.clave);

            await prisma.usuario.update({
                where: { id: userId },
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


    public async recuperarClaveSMS(telefono: string, metadata?: { ip?: string, userAgent?: string, origin?: string }) {
        try {
            let usuario = await prisma.usuario.findFirst({
                where: { telefono: telefono }
            });

            if (!usuario) {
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

            const body = buildOtpSmsBody('Tu código de recuperación para La Carreta es', code, metadata?.origin);

            await sendSms(
                usuario.telefono || telefono,
                body,
                'PASSWORD_RECOVERY_SMS',
                usuario.id,
                metadata
            );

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

            return { success: true, message: "Contraseña actualizada correctamente" };

        } catch (error) {
            console.error("Error cambiarClaveToken:", error);
            throw CustomError.badRequest("Error al cambiar la contraseña. El token puede haber expirado.");
        }
    }
}
