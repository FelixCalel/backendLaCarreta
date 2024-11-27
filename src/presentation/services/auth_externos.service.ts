import { firebaseAdmin } from '../../config/firebase.config';
import { RegistroUsuarioDto } from "../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { CustomError } from "../../domain/errors/custom.error";
import { LoginUsuarioDto } from "../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { EmailService } from "../services/email.services";
import { UsuarioRepositoryImpl } from "../../infrastructure/repositories/usuario.repository.impl";
import { prisma } from "../../data/postgres";
import { bcrypAdapter } from '../../config/bcrypt.adapter';
import { BuscarUsuariosDto } from '../../domain/dtos/socios/auth_externos/buscar-usuario.dto';

export class AuthExternoService {
    constructor(
        readonly emailServices: EmailService,
        readonly repository: UsuarioRepositoryImpl,
    ) {}

    // Registro de usuario principal
    public async registroUsuario(registroUsuarioDto: RegistroUsuarioDto) {
        console.log('RegistroUsuarioDto recibido en el servicio:', registroUsuarioDto);
    
        if (!registroUsuarioDto.paisId) {
            throw CustomError.badRequest('El campo paisId es requerido.');
        }
    
        const existUsuario = await prisma.usuario.findFirst({ where: { correo: registroUsuarioDto.correo } });
        if (existUsuario) return CustomError.badRequest('El correo ya existe');
    
        try {
            // Crear el usuario en Firebase
            const userRecord = await firebaseAdmin.auth().createUser({
                email: registroUsuarioDto.correo,
                password: registroUsuarioDto.contrasena,
                displayName: `${registroUsuarioDto.nombre} ${registroUsuarioDto.apellido}`,
            });
    
            try {
                // Enviar correo de verificación
                await this.enviarCorreoVerificacion(userRecord.email!);
            } catch (emailError) {
                console.error('Error al enviar el correo de verificación:', emailError);
            }
    
            // Encriptar la contraseña antes de guardar en la base de datos
            registroUsuarioDto.contrasena = bcrypAdapter.hash(registroUsuarioDto.contrasena);
    
            // Guarda el usuario en la base de datos
            try {
                registroUsuarioDto.firebase_uid = userRecord.uid;
    
                const usuario = await prisma.usuario.create({
                    data: {
                        nombre: registroUsuarioDto.nombre,
                        apellido: registroUsuarioDto.apellido,
                        correo: registroUsuarioDto.correo,
                        contrasena: registroUsuarioDto.contrasena,
                        telefono: registroUsuarioDto.telefono,
                        estaActivo: registroUsuarioDto.estaActivo,
                        creadoEl: new Date(),
                        actualizadoEl: new Date(),
                        correoValidado: registroUsuarioDto.correoValidado,
                        firebase_uid: registroUsuarioDto.firebase_uid,
                        paisId: registroUsuarioDto.paisId,
                        roleId: registroUsuarioDto.roleId, 
                    },
                });
    
                const { contrasena, ...rest } = usuario;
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
    
    
    
    

    // Inicio de sesión
    public async login(loginUsuarioDto: LoginUsuarioDto) {
        try {
            console.log('Intentando obtener usuario en Firebase con el email:', loginUsuarioDto.correo);
            
            // Obtener el usuario por correo
            const userRecord = await firebaseAdmin.auth().getUserByEmail(loginUsuarioDto.correo);
    
            if (!userRecord.emailVerified) {
                console.log('El usuario no ha verificado el correo electrónico');
                throw CustomError.badRequest('Por favor verifica tu correo electrónico antes de iniciar sesión.');
            }
    
            console.log('Usuario encontrado en Firebase:', userRecord.uid);
            
            // Buscar el usuario en tu base de datos local
            const usuario = await prisma.usuario.findFirst({ where: { firebase_uid: userRecord.uid }});
    
            if (!usuario) {
                console.log('El usuario no está registrado en el sistema.');
                throw CustomError.badRequest('El usuario no está registrado en el sistema.');
            }
    
            // Comparar la contraseña ingresada con la almacenada, usar await correctamente
            const isMatch = await bcrypAdapter.compare(
                loginUsuarioDto.contrasena,
                usuario.contrasena,
            );
    
            if (!isMatch) {
                console.log('La contraseña no es válida');
                throw CustomError.badRequest('La contraseña no es válida');
            }
    
            // Generar un custom token en Firebase
            const token = await firebaseAdmin.auth().createCustomToken(userRecord.uid);
    
            // Excluir la contraseña del objeto usuario al devolverlo
            const { contrasena, ...usuarioDatos } = usuario;
    
            // Devuelve el usuario y el token generado
            return { usuario: usuarioDatos, token };
    
        } catch (error) {
            console.error('Error durante el inicio de sesión:', error);
    
            // Si el error es del tipo CustomError, lo lanzamos directamente
            if (error instanceof CustomError) {
                throw error;
            }
    
            // Si es otro tipo de error, lanzamos un mensaje genérico
            throw CustomError.badRequest('Error al iniciar sesión.');
        }
    }
    

    // Cambio de clave a través de correo electrónico
    public async cambio_clave_email(recuperarClaveDto: RecuperarClaveDto) {
        const existUsuario = await prisma.usuario.findFirst({ where: { correo: recuperarClaveDto.correo }});
        if (!existUsuario) throw CustomError.badRequest('El correo no existe.');

        try {
            const link = await firebaseAdmin.auth().generatePasswordResetLink(recuperarClaveDto.correo);
            const html = `
                <p>Hola,</p>
                <p>Recibimos una solicitud para restablecer tu contraseña. Haz clic en el siguiente enlace para restablecerla:</p>
                <p><a href="${link}">Restablecer Contraseña</a></p>
                <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>
            `;
            await this.emailServices.sendEmail({
                to: recuperarClaveDto.correo,
                subject: 'Restablecimiento de Contraseña',
                htmlBody: html,
            });

            return true;
        } catch (error) {
            throw CustomError.internalServer('Error al enviar el correo de restablecimiento de contraseña.');
        }
    }

    public async asignarRutasAUsuario(userId: number, rutaId: number[]) {
        try {
          // Verificar si el usuario existe
          const usuarioExiste = await prisma.usuario.findUnique({ where: { id: userId } });
          if (!usuarioExiste) {
            throw new Error('El usuario no existe');
          }
      
          // Conectar el usuario con las rutas utilizando Prisma
          const usuarioActualizado = await prisma.usuario.update({
            where: { id: userId },
            data: {
              rutas: {
                connect: rutaId.map((rutaId) => ({ id: rutaId })), // Conectar múltiples rutas
              },
            },
            include: { rutas: true },  // Incluir las rutas en la respuesta
          });
      
          return usuarioActualizado;
        } catch (error) {
          console.error('Error al asignar las rutas al usuario:', error);
          throw new Error('Error al asignar las rutas al usuario.');
        }
      }


      public async desasignarRutasDeUsuario(userId: number, rutaId: number[]) {
        try {
            // Verificar si el usuario existe
            const usuarioExiste = await prisma.usuario.findUnique({ where: { id: userId } });
            if (!usuarioExiste) {
                throw new Error('El usuario no existe');
            }
    
            // Desconectar el usuario de las rutas utilizando Prisma
            const usuarioActualizado = await prisma.usuario.update({
                where: { id: userId },
                data: {
                    rutas: {
                        disconnect: rutaId.map((id) => ({ id })), // Desconectar las rutas especificadas
                    },
                },
                include: { rutas: true },  // Incluir las rutas en la respuesta
            });
    
            return usuarioActualizado;
        } catch (error) {
            console.error('Error al desasignar las rutas al usuario:', error);
            throw new Error('Error al desasignar las rutas al usuario.');
        }
    }
    
      
      

    // Cambio de clave
    public async cambio_clave(recuperarClaveDto: RecuperarClaveDto) {
        const token = recuperarClaveDto.token ?? '';
        const clave = recuperarClaveDto.clave ?? '';

        const user = await firebaseAdmin.auth().verifyIdToken(token);
        if (!user) throw CustomError.badRequest('Token inválido.');

        try {
            console.log('Verificando token de Firebase...');
            const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
            const uid = decodedToken.uid;
            console.log('Token verificado. UID:', uid);
    
            const userRecord = await firebaseAdmin.auth().getUser(uid);
            if (!userRecord) {
                throw CustomError.badRequest('Usuario no encontrado en Firebase.');
            }
            console.log('Usuario encontrado en Firebase:', userRecord.uid);
    
            console.log('Actualizando contraseña en Firebase...');
            await firebaseAdmin.auth().updateUser(uid, {
                password: clave,
            });

            await prisma.usuario.update({
                where: { firebase_uid: user.uid },
                data: { actualizadoEl: new Date() },
            });

            return true;
        } catch (error) {
            console.error('Error al cambiar la contraseña:', error);
            throw CustomError.internalServer('Error al cambiar la contraseña.');
        }
    }

    // Listado de usuarios
    public async lista_usuarios(buscarUsuariosDto: BuscarUsuariosDto) {
        const usuarios = await prisma.usuario.findMany({
            where: { /* condiciones según buscarUsuariosDto */ },
            skip: (buscarUsuariosDto.page - 1) * buscarUsuariosDto.limit,
            take: buscarUsuariosDto.limit,
            include: {
                rutas: true, // Incluir las rutas asignadas a cada usuario
            },
        });
    
        const total = await prisma.usuario.count({ where: { /* condiciones según buscarUsuariosDto */ } });
        const page = buscarUsuariosDto.page;
        const limit = buscarUsuariosDto.limit;
    
        return { usuarios, total, page, limit };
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

    public async actualizarEstadoUsuario(id: number, estaActivo: boolean) {
        try {
            // Verificar si el usuario existe
            const usuario = await prisma.usuario.findUnique({ where: { id } });
            if (!usuario) {
                throw new Error('Usuario no encontrado');
            }
    
            // Actualizar el estado del usuario
            const usuarioActualizado = await prisma.usuario.update({
                where: { id },
                data: { estaActivo, actualizadoEl: new Date() },
            });
    
            return usuarioActualizado;
        } catch (error) {
            console.error('Error al actualizar el estado del usuario:', error);
            throw new Error('Error al actualizar el estado del usuario');
        }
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
                    correoValidado: true,
                    estaActivo: true,
                    actualizadoEl: new Date(),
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
