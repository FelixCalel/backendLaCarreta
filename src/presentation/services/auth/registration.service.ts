import { firebaseAdmin } from "../../../config/firebase.config";
import { envs } from "../../../config/envs";
import { RegistroUsuarioDto } from "../../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { CustomError } from "../../../domain/errors/custom.error";
import { EmailService } from "../../services/email.services";
import { prisma } from "../../../data/postgres";
import { bcrypAdapter } from "../../../config/bcrypt.adapter";
import * as path from "path";
import { existsSync } from "fs";
import { RecaptchaService } from '../../../infrastructure/services/recaptcha.service';
import { buildOtpSmsBody, sendSms } from "../../../config/sms.service";

export class RegistrationService {
    constructor(
        private readonly emailServices: EmailService,
    ) { }

    public async registroUsuario(dto: RegistroUsuarioDto, frontendUrl: string = envs.FRONTEND_URL, metadata?: { ip?: string, userAgent?: string }) {
        if (!dto.paisId)
            throw CustomError.badRequest("El campo paisId es requerido.");
        if (!dto.correo && !dto.telefono)
            throw CustomError.badRequest("Debe proporcionar correo o teléfono.");

        if ((dto as any).captchaToken) {
            const recaptchaService = new RecaptchaService();
            const assessment = await recaptchaService.createAssessment((dto as any).captchaToken, 'register');

            if (!assessment.valid || (assessment.score ?? 0) < 0.5) {
                throw CustomError.badRequest("Verificación de seguridad fallida (Bot detectado).");
            }
        }
        if (dto.correo) {
            const dup = await prisma.usuario.findFirst({
                where: { correo: dto.correo },
            });
            if (dup) throw CustomError.badRequest("El correo ya existe");
        }

        if (dto.telefono) {
            const cleanPhone = dto.telefono.replace(/\s/g, '');
            let dupPhone = await prisma.usuario.findFirst({ where: { telefono: dto.telefono } });

            if (!dupPhone) {
                const countries = await prisma.pais.findMany({
                    where: { estaActivo: true, dialCode: { not: null } },
                    select: { dialCode: true }
                });

                for (const country of countries) {
                    if (!country.dialCode) continue;
                    const prefix = country.dialCode.startsWith('+') ? country.dialCode : `+${country.dialCode}`;

                    const localToInternational = `${prefix}${cleanPhone}`;
                    const internationalToLocal = cleanPhone.startsWith(prefix) ? cleanPhone.slice(prefix.length) : null;

                    const possibleMatches = [localToInternational];
                    if (internationalToLocal) possibleMatches.push(internationalToLocal);

                    dupPhone = await prisma.usuario.findFirst({
                        where: { telefono: { in: possibleMatches } }
                    });

                    if (dupPhone) break;
                }
            }

            if (dupPhone) throw CustomError.badRequest("El número de teléfono ya está registrado.");
        }

        const hashed = bcrypAdapter.hash(dto.contrasena);
        const verificationMethod = dto.verificationMethod === 'sms' ? 'sms' : 'email';
        const shouldUseEmailVerification = !!dto.correo && verificationMethod === 'email';
        const shouldUseSmsVerification = !!dto.telefono && (!dto.correo || verificationMethod === 'sms');

        let userRecord: { uid: string; email?: string | null } | null = null;
        let usuario: { id: number; contrasena: string } | null = null;

        try {
            if (dto.correo) {
                userRecord = await firebaseAdmin.auth().createUser({
                    email: dto.correo,
                    password: dto.contrasena,
                    displayName: `${dto.nombre} ${dto.apellido}`,
                });
                if (shouldUseEmailVerification) {
                    await this.enviarCorreoVerificacion(userRecord.email!, frontendUrl);
                }
            } else {
                userRecord = await firebaseAdmin.auth().createUser({
                    phoneNumber: dto.telefono!,
                    password: dto.contrasena,
                    displayName: `${dto.nombre} ${dto.apellido}`,
                });
            }

            const userData = {
                nombre: dto.nombre,
                apellido: dto.apellido,
                correo: dto.correo ?? undefined,
                telefono: dto.telefono ?? undefined,
                contrasena: hashed,
                estaActivo: dto.estaActivo,
                correoValidado: false,
                firebase_uid: userRecord.uid,
                paisId: Number(dto.paisId),
                roleId: dto.roleId ?? 0,
            };

            try {
                usuario = await prisma.usuario.create({ data: userData });
            } catch (createError: any) {
                if (!this.isDuplicateUsuarioIdError(createError)) throw createError;

                console.warn("[REGISTRO_USUARIO_ID_SEQUENCE_MISMATCH] Reajustando secuencia de auth.usuarios.id");
                await this.syncUsuarioIdSequence();
                usuario = await prisma.usuario.create({ data: userData });
            }

            if (shouldUseSmsVerification && dto.telefono) {
                const code = Math.floor(100000 + Math.random() * 900000).toString();
                await prisma.usuario.update({
                    where: { id: usuario.id },
                    data: {
                        otpCode: code,
                        otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000)
                    }
                });

                const body = buildOtpSmsBody('Tu código de verificación de La Carreta es', code);

                try {
                    await sendSms(
                        dto.telefono,
                        body,
                        'REGISTRATION_VERIFICATION',
                        usuario.id,
                        metadata
                    );
                } catch (smsError) {
                    try {
                        await prisma.usuario.delete({ where: { id: usuario.id } });
                    } catch (deleteDbError) {
                        console.error('Rollback DB user failed after SMS registration error:', deleteDbError);
                    }

                    try {
                        await firebaseAdmin.auth().deleteUser(userRecord.uid);
                    } catch (deleteFirebaseError) {
                        console.error('Rollback Firebase user failed after SMS registration error:', deleteFirebaseError);
                    }

                    throw CustomError.badRequest('No se pudo enviar el código SMS de verificación. Intenta nuevamente.');
                }
            }

            const { contrasena, ...rest } = usuario;
            return { usuario: rest, token: "" };
        } catch (e) {
            console.error("registroUsuario error:", e);
            if (e instanceof CustomError) throw e;
            throw CustomError.internalServer("Error al registrar el usuario.");
        }
    }

    private isDuplicateUsuarioIdError(error: any): boolean {
        if (error?.code !== 'P2002') return false;
        const target = error?.meta?.target;
        if (!Array.isArray(target)) return false;
        return target.includes('id');
    }

    private async syncUsuarioIdSequence() {
        await prisma.$executeRawUnsafe(`
            SELECT setval(
                pg_get_serial_sequence('"auth"."usuarios"', 'id'),
                COALESCE((SELECT MAX(id) FROM "auth"."usuarios"), 0) + 1,
                false
            );
        `);
    }

    private async enviarCorreoVerificacion(email: string, frontendUrl: string) {
        const link = await firebaseAdmin
            .auth()
            .generateEmailVerificationLink(email);

        const urlObj = new URL(link);
        const oobCode = urlObj.searchParams.get("oobCode");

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

        const logoCandidates = [
            path.resolve(process.cwd(), '../frontendlacarreta/public/images/logo.png'),
            path.resolve(process.cwd(), 'public/images/logo.png'),
        ];
        const logoPath = logoCandidates.find((candidate) => existsSync(candidate));

        await this.emailServices.sendEmail({
            to: email,
            subject: "Verifica tu correo electrónico - La Carreta",
            htmlBody: html,
            textBody: `Hola, gracias por registrarte en La Carreta. Por favor verifica tu correo electrónico en el siguiente enlace: ${customLink}`,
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
    }
}
