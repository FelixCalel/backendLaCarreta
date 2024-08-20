import { firebaseAdmin } from '../../config/firebase.config';
import { RegistroUsuarioDto } from "../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { CustomError } from "../../domain/errors/custom.error";
import { LoginUsuarioDto } from "../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { EmailService } from "../services/email.services";
import { UsuarioRepositoryImpl } from "../../infrastructure/repositories/usuario.repository.impl";
import { RegistroUsuarioHijoDto } from "../../domain/dtos/socios/auth_externos/registro-usuario-hijo.dto";
import { ActivarUsuarioHijoDto } from "../../domain/dtos/socios/auth_externos/activar-usuario-hijo.dto";
import { prisma } from "../../data/postgres";

export class AuthExternoService {
    constructor(
        readonly emailServices: EmailService,
        readonly repository: UsuarioRepositoryImpl,
    ) {}

    // Registro de usuario principal
    public async registroUsuario(registroUsuarioDto: RegistroUsuarioDto) {
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: registroUsuarioDto.correo_electronico}});
        if(existUsuario) return CustomError.badRequest('El correo ya existe');
    
        try {
            // 1. Crear el usuario en Firebase
            const userRecord = await firebaseAdmin.auth().createUser({
                email: registroUsuarioDto.correo_electronico,
                password: registroUsuarioDto.password,
                displayName: `${registroUsuarioDto.nombres} ${registroUsuarioDto.apellidos}`,
            });
    
            try {
                // 2. Envía el correo de verificación
                await this.enviarCorreoVerificacion(userRecord.email!);
            } catch (emailError) {
                console.error('Error al enviar el correo de verificación:', emailError);
                // No interrumpir el flujo de registro si el correo falla
            }
    
            // 3. Guarda el usuario en la base de datos
            try {
                registroUsuarioDto.firebase_uid = userRecord.uid;
                const usuario = await prisma.usuario.create({
                    data: registroUsuarioDto as any,
                });
    
                const { password, ...rest } = usuario;
                return { usuario: rest, token: "" };
            } catch (dbError) {
                console.error('Error al guardar el usuario en la base de datos:', dbError);
                throw CustomError.internalServer('Error al registrar el usuario.');
            }
        } catch (firebaseError) {
            console.error('Error al crear el usuario en Firebase:', firebaseError);
            throw CustomError.internalServer('Error al registrar el usuario.');
        }
    }
    

    // Registro de usuario hijo
    public async registroUsuarioHijo(registroUsuarioHijoDto: RegistroUsuarioHijoDto) {
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: registroUsuarioHijoDto.correo_electronico, parentId: registroUsuarioHijoDto.parentId}});
        if(existUsuario) return CustomError.badRequest('El correo ya existe');

        try {
            const userRecord = await firebaseAdmin.auth().createUser({
                email: registroUsuarioHijoDto.correo_electronico,
                password: 'temporaryPassword', // Asignar una contraseña temporal que luego deberá ser cambiada
                displayName: `${registroUsuarioHijoDto.nombres} ${registroUsuarioHijoDto.apellidos}`,
            });

            // Envía el correo de verificación con un enlace para activar la cuenta del hijo
            await this.enviarCorreoVerificacionHijo(userRecord.email!, registroUsuarioHijoDto);

            // Guarda el usuario hijo en la base de datos
            registroUsuarioHijoDto.firebase_uid = userRecord.uid;
            const usuario = await prisma.usuario.create({
                data: registroUsuarioHijoDto as any,
            });

            const { password, ...rest } = usuario;
            return { usuario: rest, token: "" };
        } catch (error) {
            throw CustomError.internalServer('Error al registrar el usuario hijo.');
        }
    }

    // Activación de usuario hijo
// Activación de usuario hijo
public async activarUsuarioHijo(activarUsuarioHijoDto: ActivarUsuarioHijoDto) {
    const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: activarUsuarioHijoDto.correo_electronico, parentId: activarUsuarioHijoDto.parentId}});
    if (!existUsuario) return CustomError.badRequest('El usuario no existe.');
    
    // Verificar si firebase_uid es null
    if (!existUsuario.firebase_uid) {
        throw CustomError.internalServer('El usuario no tiene un UID de Firebase asociado.');
    }

    try {
        await firebaseAdmin.auth().updateUser(existUsuario.firebase_uid, {
            password: activarUsuarioHijoDto.password,
            emailVerified: true,
        });

        activarUsuarioHijoDto.id = existUsuario.id;
        activarUsuarioHijoDto.estado = true;
        activarUsuarioHijoDto.correo_validado = true;
        activarUsuarioHijoDto.update_at = new Date();

        const usuarioActivo = await prisma.usuario.update({
            where: { id: activarUsuarioHijoDto.id },
            data: activarUsuarioHijoDto,
        });

        const { password, ...rest } = usuarioActivo;
        return { usuario: rest, token: "" };
    } catch (error) {
        throw CustomError.internalServer('Error al activar el usuario hijo.');
    }
}


    // Inicio de sesión
    public async login(loginUsuarioDto: LoginUsuarioDto) {
        try {
            const userRecord = await firebaseAdmin.auth().getUserByEmail(loginUsuarioDto.correo_electronico);
            if (!userRecord.emailVerified) {
                throw CustomError.badRequest('Por favor verifica tu correo electrónico antes de iniciar sesión.');
            }

            const usuario = await prisma.usuario.findFirst({ where: { firebase_uid: userRecord.uid }});
            if (!usuario) throw CustomError.badRequest('El usuario no está registrado en el sistema.');

            // Generar un custom token en Firebase
            const token = await firebaseAdmin.auth().createCustomToken(userRecord.uid);
            const { password, ...usuarioDatos } = usuario;
            return { usuario: usuarioDatos, token };
        } catch (error) {
            throw CustomError.badRequest('Error al iniciar sesión.');
        }
    }

    // Cambio de clave a través de correo electrónico
    public async cambio_clave_email(recuperarClaveDto: RecuperarClaveDto) {
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: recuperarClaveDto.correo_electronico }});
        if(!existUsuario) throw CustomError.badRequest('El correo no existe.');
    
        try {
            const link = await firebaseAdmin.auth().generatePasswordResetLink(recuperarClaveDto.correo_electronico);
            const html = `
                <p>Hola,</p>
                <p>Recibimos una solicitud para restablecer tu contraseña. Haz clic en el siguiente enlace para restablecerla:</p>
                <p><a href="${link}">Restablecer Contraseña</a></p>
                <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>
            `;
            await this.emailServices.sendEmail({
                to: recuperarClaveDto.correo_electronico,
                subject: 'Restablecimiento de Contraseña',
                htmlBody: html,
            });
    
            return true;
        } catch (error) {
            throw CustomError.internalServer('Error al enviar el correo de restablecimiento de contraseña.');
        }
    }
    

    // Cambio de clave
    public async cambio_clave(recuperarClaveDto: RecuperarClaveDto) {
        const token = recuperarClaveDto.token ?? ''; // Valor por defecto
        const clave = recuperarClaveDto.clave ?? ''; // Valor por defecto
    
        const user = await firebaseAdmin.auth().verifyIdToken(token);
        if (!user) throw CustomError.badRequest('Token inválido.');
    
        try {
            await firebaseAdmin.auth().updateUser(user.uid, {
                password: clave,
            });
    
            await prisma.usuario.update({
                where: { firebase_uid: user.uid },
                data: { update_at: new Date() },
            });
    
            return true;
        } catch (error) {
            throw CustomError.internalServer('Error al cambiar la contraseña.');
        }
    }
    
    

    // Listado de usuarios
    public async lista_usuarios(id: number) {
        try {
            const usuarios = await prisma.usuario.findMany({
                where: { parentId: id },
                select: {
                    id: true,
                    correo_electronico: true,
                    nombres: true,
                    apellidos: true,
                    estado: true,
                    parentId: true,
                    rollId: true,
                }
            });
            return usuarios;
        } catch (error) {
            throw CustomError.badRequest('Error al obtener la lista de usuarios.');
        }
    }

    // Método auxiliar para enviar correo de verificación
    private async enviarCorreoVerificacion(email: string) {
        const link = await firebaseAdmin.auth().generateEmailVerificationLink(email);
        const html = `
            <p>Hola,</p>
            <p>Gracias por registrarte. Por favor, verifica tu correo electrónico haciendo clic en el siguiente enlace:</p>
            <p><a href="${link}">Verificar mi correo</a></p>
        `;
        await this.emailServices.sendEmail({
            to: email,
            subject: 'Verifica tu correo electrónico',
            htmlBody: html,
        });
    }

    // Método auxiliar para enviar correo de verificación para usuario hijo
    private async enviarCorreoVerificacionHijo(email: string, registroUsuarioHijoDto: RegistroUsuarioHijoDto) {
        const link = await firebaseAdmin.auth().generateEmailVerificationLink(email);
        const html = `
            <p>Hola ${registroUsuarioHijoDto.nombres},</p>
            <p>Tu cuenta ha sido creada como parte de nuestro sistema. Por favor, verifica tu correo electrónico y configura tu cuenta haciendo clic en el siguiente enlace:</p>
            <p><a href="${link}">Activar mi cuenta</a></p>
        `;
        await this.emailServices.sendEmail({
            to: email,
            subject: 'Activación de cuenta',
            htmlBody: html,
        });
    }

        // Validar el correo electrónico a través del token de Firebase
        public async validateEmail(token: string): Promise<void> {
            try {
                // Verifica el token y extrae el UID del usuario
                const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
                const uid = decodedToken.uid;
        
                // Obtiene al usuario en Firebase y verifica si su email ya está verificado
                const userRecord = await firebaseAdmin.auth().getUser(uid);
                if (userRecord.emailVerified) {
                    throw CustomError.badRequest('El correo electrónico ya ha sido verificado.');
                }
        
                // Marca el correo como verificado en Firebase
                await firebaseAdmin.auth().updateUser(uid, {
                    emailVerified: true,
                });
        
                // Actualiza el estado del usuario en la base de datos
                await prisma.usuario.update({
                    where: { firebase_uid: uid },
                    data: {
                        correo_validado: true,
                        estado: true,
                        update_at: new Date(),
                    },
                });
        
            } catch (error) {
                if (error instanceof Error && (error as any).code === 'auth/argument-error') {
                    throw CustomError.badRequest('Token inválido o expirado.');
                }
                throw CustomError.internalServer('Error al validar el correo electrónico.');
            }
        }
        
}
