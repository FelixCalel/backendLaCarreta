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
import { bcrypAdapter } from '../../config/bcrypt.adapter';
import { regularExps } from '../../config/fnc_regular_expresiones';

export class AuthExternoService {
    constructor(
        readonly emailServices: EmailService,
        readonly repository: UsuarioRepositoryImpl,
    ) {}

    // Registro de usuario principal
// Registro de usuario
public async registroUsuario(registroUsuarioDto: RegistroUsuarioDto) {
    const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: registroUsuarioDto.correo_electronico}});
    if(existUsuario) return CustomError.badRequest('El correo ya esta asociado a una cuenta');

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

        // Encriptar la contraseña antes de guardar en la base de datos
        registroUsuarioDto.password = bcrypAdapter.hash(registroUsuarioDto.password);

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
        if(existUsuario) return CustomError.badRequest('El correo ya esta asociado a una cuenta');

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


public async login(loginUsuarioDto: LoginUsuarioDto) {
    try {
      console.log('Intentando obtener usuario en Firebase con el email:', loginUsuarioDto.correo_electronico);
      const userRecord = await firebaseAdmin.auth().getUserByEmail(loginUsuarioDto.correo_electronico);
  
      if (!userRecord.emailVerified) {
        console.log('El usuario no ha verificado el correo electrónico');
        throw CustomError.badRequest('Por favor verifica tu correo electrónico antes de iniciar sesión.');
      }
  
      console.log('Usuario encontrado en Firebase:', userRecord.uid);
      const usuario = await prisma.usuario.findFirst({ where: { firebase_uid: userRecord.uid }});
      
      if (!usuario) {
        console.log('El usuario no está registrado en el sistema.');
        throw CustomError.badRequest('El usuario no está registrado en el sistema.');
      }
  
      // Comparar la contraseña ingresada con la almacenada
      const isMatch = bcrypAdapter.compare(
        loginUsuarioDto.password,
        usuario.password, // Suponiendo que la contraseña está almacenada en `usuario.password`
      );
  
      if (!isMatch) {
        console.log('La contraseña no es válida');
        throw CustomError.badRequest('La contraseña no es válida');
      }
  
      // Generar un custom token en Firebase
      const token = await firebaseAdmin.auth().createCustomToken(userRecord.uid);
      const { password, ...usuarioDatos } = usuario;
      return { usuario: usuarioDatos, token };
  
    } catch (error: any) {
      if (error.code === 'auth/user-not-found') {
        console.error('Usuario no encontrado en Firebase:', error.message);
        throw CustomError.badRequest('Este usuario no existe. Por favor, crea una cuenta.');
      }
  
      console.error('Error durante el inicio de sesión:', error);
      throw CustomError.badRequest('Error al iniciar sesión.');
    }
  }
  

    // Cambio de clave a través de correo electrónico
// Cambio de clave a través de correo electrónico
public async cambio_clave_email(recuperarClaveDto: RecuperarClaveDto) {
    try {
        console.log('Correo electrónico recibido:', recuperarClaveDto.correo_electronico);

        console.log('Iniciando proceso de recuperación de contraseña para:', recuperarClaveDto.correo_electronico);

        if (!recuperarClaveDto.correo_electronico || !regularExps.email.test(recuperarClaveDto.correo_electronico)) {
            throw CustomError.badRequest('Correo electrónico no proporcionado o mal formateado.');
        }

        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: recuperarClaveDto.correo_electronico }});
        if (!existUsuario) {
            throw CustomError.badRequest('El correo no existe.');
        }

        const link = await firebaseAdmin.auth().generatePasswordResetLink(recuperarClaveDto.correo_electronico);
        console.log('Enlace de restablecimiento generado:', link);

        await prisma.usuario.update({
            where: { id: existUsuario.id }, 
            data: { update_at: new Date() },
        });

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

        console.log('Correo de restablecimiento de contraseña enviado.');
        return true;
    } catch (error) {
        console.error('Error al enviar el correo de restablecimiento de contraseña:', error);
        throw CustomError.internalServer('Error al enviar el correo de restablecimiento de contraseña.');
    }
}
    
    // Cambio de clave
    public async cambio_clave({ correo_electronico, clave, token }: { correo_electronico: string; clave: string; token: string }) {
        if (!token) {
            throw CustomError.badRequest('Token no proporcionado.');
        }

        if (!clave || clave.length < 6) {
            throw CustomError.badRequest('La nueva contraseña debe tener al menos 6 caracteres.');
        }

        try {
            // Verificar el token de Firebase para obtener el UID del usuario.
            const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
            const uid = decodedToken.uid;

            // Obtener el usuario en Firebase para asegurarse de que existe.
            const userRecord = await firebaseAdmin.auth().getUser(uid);
            if (!userRecord) {
                throw CustomError.badRequest('Usuario no encontrado en Firebase.');
            }

            // Actualizar la contraseña en Firebase.
            await firebaseAdmin.auth().updateUser(uid, {
                password: clave,
            });

            // Hashear la nueva contraseña antes de guardarla en PostgreSQL.
            const hashedPassword = bcrypAdapter.hash(clave);

            // Actualizar la contraseña en la base de datos.
            await prisma.usuario.update({
                where: { firebase_uid: uid },
                data: { 
                    password: hashedPassword,  // Actualizar la contraseña en PostgreSQL.
                    update_at: new Date(),      // Actualizar la fecha de la última modificación.
                },
            });

            console.log('Contraseña cambiada exitosamente para el usuario con UID:', uid);

            return true;
        } catch (error) {
            console.error('Error al cambiar la contraseña:', error);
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
