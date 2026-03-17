import { firebaseAdmin } from "../../../config/firebase.config";
import { envs } from "../../../config/envs";
import { JWTGenerator } from "../../../config/jwt.adapter";
import { LoginUsuarioDto } from "../../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { CustomError } from "../../../domain/errors/custom.error";
import { prisma } from "../../../data/postgres";
import { bcrypAdapter } from "../../../config/bcrypt.adapter";
import { buildOtpSmsBody, sendSms } from "../../../config/sms.service";

export class LoginService {
    constructor() { }

    private isValidE164Phone(phone?: string | null): boolean {
        if (!phone) return false;
        return /^\+[1-9]\d{7,14}$/.test(String(phone).trim());
    }

    private maskPhone(phone?: string | null): string {
        const value = String(phone ?? "").trim();
        if (!value) return "N/A";
        if (value.length <= 4) return value;
        return `${"*".repeat(Math.max(0, value.length - 4))}${value.slice(-4)}`;
    }

    public async verifyUserPhone(telefono: string, code: string) {
        try {
            const user = await prisma.usuario.findFirst({ where: { telefono } });
            if (!user) {
                return { valid: false, message: 'Usuario no encontrado' };
            }

            const isValid = user.otpCode === code && user.otpExpiresAt && user.otpExpiresAt > new Date();

            if (isValid) {
                await prisma.usuario.update({
                    where: { id: user.id },
                    data: {
                        correoValidado: true,
                        estaActivo: true,
                        otpCode: null,
                        otpExpiresAt: null
                    }
                });
                return { valid: true };
            }
            return { valid: false, message: 'Código inválido o expirado' };

        } catch (error) {
            console.error("Verify Phone Error:", error);
            throw CustomError.badRequest("Error al verificar el teléfono");
        }
    }

    public async login(loginUsuarioDto: LoginUsuarioDto, metadata?: { ip?: string, userAgent?: string }) {
        try {
            const { identifier, contrasena } = loginUsuarioDto;

            let usuario = await prisma.usuario.findFirst({
                where: {
                    OR: [
                        { correo: identifier },
                        { telefono: identifier }
                    ]
                },
            });

            if (!usuario) {
                const cleanIdentifier = identifier.replace(/\s/g, '');
                const isNumeric = /^\d+$/.test(cleanIdentifier);

                if (isNumeric) {
                    const countries = await prisma.pais.findMany({
                        where: { estaActivo: true, dialCode: { not: null } },
                        select: { dialCode: true }
                    });

                    for (const country of countries) {
                        if (!country.dialCode) continue;
                        const prefix = country.dialCode.startsWith('+') ? country.dialCode : `+${country.dialCode}`;
                        const potentialPhone = `${prefix}${cleanIdentifier}`;

                        const found = await prisma.usuario.findFirst({ where: { telefono: potentialPhone } });
                        if (found) {
                            usuario = found;
                            break;
                        }
                    }

                    if (!usuario) {
                        usuario = await prisma.usuario.findFirst({
                            where: {
                                telefono: {
                                    endsWith: cleanIdentifier,
                                },
                            },
                        });
                    }
                }
            }

            if (!usuario) {
                if (!usuario) {
                    throw CustomError.badRequest("El usuario no está registrado.");
                }
            }

            if (!usuario.estaActivo) {
                throw CustomError.badRequest("Usuario inactivo.");
            }

            const isMatching = bcrypAdapter.compare(contrasena, usuario.contrasena);
            if (!isMatching) {
                throw CustomError.badRequest("Credenciales inválidas.");
            }

            const { trustToken } = loginUsuarioDto;
            if (trustToken) {
                try {
                    console.log("Validating Trust Token:", trustToken.substring(0, 10) + "...");
                    const payload = await JWTGenerator.validateToken<{ sub: string }>(trustToken, 'trustToken');
                    console.log("Trust Token Payload:", payload);

                    if (payload && payload.sub === String(usuario.id)) {
                        console.log("Trust Token Accepted for User:", usuario.id);
                        const authResponse = await this.generateAuthResponse(usuario);
                        return authResponse;
                    } else {
                        console.warn(`Trust Token Mismatch. Token Sub: ${payload?.sub}, User ID: ${usuario.id}`);
                    }
                } catch (err) {
                    console.warn("Trust token validation failed with error:", err);
                }
            } else {
                console.log("No Trust Token provided in login request.");
            }

            let phoneToSend = String(usuario.telefono ?? "").trim();
            if (!this.isValidE164Phone(phoneToSend)) {
                console.error("[LOGIN_2FA_BLOCKED_INVALID_PHONE]", {
                    userId: usuario.id,
                    identifier,
                    phoneMasked: this.maskPhone(phoneToSend),
                    reason: "invalid_or_missing_e164_phone",
                    ip: metadata?.ip,
                    userAgent: metadata?.userAgent,
                });
                throw CustomError.badRequest("El usuario no tiene un teléfono válido para 2FA.");
            }

            const code = Math.floor(100000 + Math.random() * 900000).toString();
            await prisma.usuario.update({
                where: { id: usuario.id },
                data: {
                    otpCode: code,
                    otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000)
                }
            });

            const body = buildOtpSmsBody('Tu código de acceso de La Carreta es', code);

            try {
                await sendSms(
                    phoneToSend,
                    body,
                    'LOGIN_2FA',
                    usuario.id,
                    metadata
                );
            } catch (smsError) {
                const providerError = smsError as any;
                console.error("[LOGIN_2FA_BLOCKED_SMS_SEND_FAILED]", {
                    userId: usuario.id,
                    identifier,
                    phoneMasked: this.maskPhone(phoneToSend),
                    reason: "sms_provider_failed",
                    errorMessage: providerError?.message,
                    errorCode: providerError?.code,
                    errorStatus: providerError?.status,
                    ip: metadata?.ip,
                    userAgent: metadata?.userAgent,
                });
                throw CustomError.badRequest("No se pudo enviar el código de verificación SMS.");
            }

            return {
                status: '2fa_required',
                userId: usuario.id,
                maskedPhone: phoneToSend.slice(-4)
            };

        } catch (error) {
            if (error instanceof CustomError) {
                throw error;
            }
            console.error(error);
            throw CustomError.badRequest("Error al iniciar sesión.");
        }
    }

    public async verifyLogin2FA(userId: number, code: string) {
        const usuario = await prisma.usuario.findUnique({ where: { id: userId } });
        if (!usuario) throw CustomError.badRequest("Usuario no encontrado.");

        const isValid = usuario.otpCode === code && usuario.otpExpiresAt && usuario.otpExpiresAt > new Date();

        if (!isValid) {
            throw CustomError.badRequest("Código de verificación inválido o expirado.");
        }

        await prisma.usuario.update({
            where: { id: userId },
            data: {
                otpCode: null,
                otpExpiresAt: null,
                correoValidado: true,
                estaActivo: true
            }
        });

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

        const firebaseToken = await firebaseAdmin.auth().createCustomToken(usuario.firebase_uid || String(usuario.id));
        const permissions = await this.getPermissions(usuario.roleId);

        const trustToken = JWTGenerator.generateToken({ sub: String(usuario.id) }, "trustToken", {
            expiresIn: '365d'
        });

        const { contrasena, ...usuarioDatos } = usuario;
        return {
            usuario: usuarioDatos,
            token: jwt,
            access_token: jwt,
            firebaseToken,
            permissions,
            trustToken,
            refresh_token: trustToken
        };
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

    public async sincronizarVerificacion(email: string): Promise<{ trustToken: string; userId: number; email: string }> {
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

            const trustToken = JWTGenerator.generateToken(
                { sub: String(usuario.id) },
                "trustToken",
                { expiresIn: '365d' }
            );

            return {
                trustToken,
                userId: usuario.id,
                email: usuario.correo || email,
            };
        } catch (error) {
            console.error("Error al sincronizar verificación:", error);
            if (error instanceof CustomError) throw error;
            throw CustomError.internalServer("Error al sincronizar la verificación del correo.");
        }
    }

    public async exchangeFirebaseToken(firebaseToken: string) {
        try {
            let decodedToken: any;
            try {
                decodedToken = await firebaseAdmin.auth().verifyIdToken(firebaseToken);
            } catch (e: any) {
                if (e?.code === "auth/id-token-expired") {
                    throw CustomError.unauthorized("auth/id-token-expired");
                }
                throw CustomError.unauthorized("invalid-id-token");
            }

            if (!decodedToken.email) {
                throw CustomError.badRequest("El token de Firebase no contiene email");
            }

            const decodedEmail = (decodedToken.email || "").trim().toLowerCase();
            let usuario = await prisma.usuario.findFirst({
                where: {
                    correo: { equals: decodedEmail, mode: "insensitive" },
                    estaActivo: true,
                },
            });

            if (!usuario && decodedToken.uid) {
                usuario = await prisma.usuario.findFirst({
                    where: { firebase_uid: decodedToken.uid, estaActivo: true },
                });
            }

            if (!usuario) {
                throw CustomError.notFound("Usuario no registrado en backend");
            }

            const authResponse = await this.generateAuthResponse(usuario);
            return authResponse;

        } catch (error) {
            if (error instanceof CustomError) throw error;
            console.error(error);
            throw CustomError.internalServer("Error al intercambiar token de Firebase.");
        }
    }

    private async generateAuthResponse(usuario: any) {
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

        const firebaseToken = await firebaseAdmin.auth().createCustomToken(usuario.firebase_uid || String(usuario.id));
        const permissions = await this.getPermissions(usuario.roleId);

        const trustToken = JWTGenerator.generateToken({ sub: String(usuario.id) }, "trustToken", {
            expiresIn: '365d'
        });

        const { contrasena, ...usuarioDatos } = usuario;
        return {
            usuario: usuarioDatos,
            token: jwt,
            access_token: jwt,
            firebaseToken,
            permissions,
            trustToken,
            refresh_token: trustToken
        };
    }

    private async getPermissions(roleId: number) {
        const rows = await prisma.asignar_role_modulo_opcion_permiso.findMany({
            where: { role_id: roleId },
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

        const hasAdminRoutes = allRoutes.some(
            (ruta) =>
                ruta.toLowerCase().includes("/admin") ||
                ruta.toLowerCase().startsWith("admin")
        );

        const isSystemAdminRole = roleId >= 1 && roleId <= 10;
        const hasAdminAccess = hasAdminRoutes || isSystemAdminRole;

        return { modules, options, perms, routes, hasAdminAccess };
    }
}
