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
import * as path from 'path';

export class AuthExternoService {
    constructor(
        readonly emailServices: EmailService,
        readonly repository: UsuarioRepositoryImpl,
    ) { }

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
            const usuario = await prisma.usuario.findFirst({ where: { firebase_uid: userRecord.uid } });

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
    public async cambio_clave_email(data: { correo: string }) {
        try {
            const usuario = await prisma.usuario.findFirst({
                where: { correo: data.correo },
            });

            if (!usuario) {
                throw CustomError.badRequest('El correo no existe en el sistema');
            }

            const actionCodeSettings = {
                url: `https://lacarreta.com/auth/reset-password`,
                handleCodeInApp: false,
            };


            // Generar el link de restablecimiento
            const resetLink = await firebaseAdmin.auth().generatePasswordResetLink(
                data.correo,
                actionCodeSettings
            );

            // Enviar el correo
            const html = `
      <h1>Recuperación de contraseña</h1>
      <p>Has solicitado cambiar tu contraseña.</p>
      <p>Haz clic en el siguiente enlace para cambiar tu contraseña:</p>
      <a href="${resetLink}">Cambiar contraseña</a>
      <p>Si no solicitaste este cambio, ignora este correo.</p>
    `;

            await this.emailServices.sendEmail({
                to: data.correo,
                subject: 'Recuperación de contraseña',
                htmlBody: html,
            });

            return { message: 'Se envió un correo para restablecer la contraseña.' };
        } catch (error) {
            console.error('Error:', error);
            throw CustomError.internalServer('Error al procesar la solicitud');
        }
    }

    
    public async verificarCambioContrasena(email: string): Promise<boolean> {
        try {
            const userRecord = await firebaseAdmin.auth().getUserByEmail(email);
            const usuario = await prisma.usuario.findFirst({
                where: { firebase_uid: userRecord.uid }
            });

            if (!usuario) {
                throw CustomError.badRequest('Usuario no encontrado');
            }

            // Verificar si la contraseña fue actualizada recientemente
            const ultimaActualizacion = usuario.actualizadoEl;
            const ahora = new Date();
            const diferenciaEnMinutos = (ahora.getTime() - ultimaActualizacion.getTime()) / (1000 * 60);

            return diferenciaEnMinutos < 5; // Retorna true si la contraseña se actualizó en los últimos 5 minutos
        } catch (error) {
            console.error('Error al verificar cambio de contraseña:', error);
            return false;
        }
    }

    public async sincronizarContrasena(correo: string) {
        try {
            // Obtener el usuario de Firebase
            const userRecord = await firebaseAdmin.auth().getUserByEmail(correo);

            // Obtener la información del usuario de tu base de datos
            const usuario = await prisma.usuario.findFirst({
                where: { firebase_uid: userRecord.uid }
            });

            if (!usuario) {
                throw CustomError.badRequest('Usuario no encontrado en la base de datos local');
            }

            // Generar un token temporal para verificar la contraseña
            const customToken = await firebaseAdmin.auth().createCustomToken(userRecord.uid);

            // Actualizar la contraseña en tu base de datos local con un hash nuevo
            const hashedPassword = bcrypAdapter.hash(customToken); // Usamos el token como referencia

            await prisma.usuario.update({
                where: { firebase_uid: userRecord.uid },
                data: {
                    contrasena: hashedPassword,
                    actualizadoEl: new Date()
                }
            });

            return {
                message: 'Contraseña sincronizada exitosamente',
                success: true
            };
        } catch (error) {
            console.error('Error al sincronizar la contraseña:', error);
            throw CustomError.internalServer('Error al sincronizar la contraseña');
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
        try {
            if (!recuperarClaveDto.correo || !recuperarClaveDto.clave) {
                throw CustomError.badRequest('Correo y nueva contraseña son requeridos');
            }

            const userRecord = await firebaseAdmin.auth().getUserByEmail(recuperarClaveDto.correo);

            // Actualizar la contraseña en Firebase
            await firebaseAdmin.auth().updateUser(userRecord.uid, {
                password: recuperarClaveDto.clave
            });

            // Encriptar la nueva contraseña para la base de datos local
            const hashedPassword = bcrypAdapter.hash(recuperarClaveDto.clave);

            // Actualizar la contraseña en la base de datos local
            await prisma.usuario.update({
                where: { firebase_uid: userRecord.uid },
                data: {
                    contrasena: hashedPassword,
                    actualizadoEl: new Date()
                }
            });

            return true;
        } catch (error) {
            console.error('Error al cambiar la contraseña:', error);
            throw CustomError.internalServer('Error al cambiar la contraseña');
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


    private async enviarCorreoVerificacion(email: string) {
        const link = await firebaseAdmin.auth().generateEmailVerificationLink(email);
        const html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Verificación de correo electrónico</title>
        <style>
            /* Estilos básicos para el correo */
            body {
                font-family: Arial, sans-serif;
                color: #333333;
                margin: 0;
                padding: 0;
                background-color: #f7f7f7;
            }
            .container {
                width: 100%;
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                border: 1px solid #dddddd;
            }
            .header {
                background-color:rgb(0, 128, 4); /* Color corporativo */
                padding: 20px;
                text-align: center;
                color: #ffffff;
            }
            .header img {
                max-width: 150px;
            }
            .content {
                padding: 20px;
            }
            .content p {
                font-size: 16px;
                line-height: 1.5;
            }
            .button {
                display: inline-block;
                padding: 15px 25px;
                margin: 20px 0;
                background-color: rgb(0, 128, 4); /* Color corporativo */
                color: #ffffff !important;
                text-decoration: none;
                border-radius: 5px;
                font-size: 16px;
            }
            .footer {
                background-color:rgb(0, 128, 4);
                padding: 10px;
                text-align: center;
                color: #777777;
            }
            .footer p {
                margin: 5px 0;
            }
            .footer img {
                max-width: 100px;
                margin-top: 10px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <img src="cid:headerImage" alt="Logo de la empresa">
            </div>
            <div class="content">
                <p>Hola,</p>
                <p>Gracias por registrarte en <strong>La Carreta</strong>. Para completar tu registro, por favor verifica tu correo electrónico haciendo clic en el siguiente botón:</p>
                <p style="text-align: center;">
                    <a href="${link}" class="button">Verificar mi correo</a>
                </p>
                <p>Si no has solicitado este correo, puedes ignorarlo.</p>
            </div>
            <div class="footer">
                <p>Atentamente,</p>
                <p>El equipo de Popoyán S.A</p>
                <img src="cid:footerImage" alt="Logo de la empresa">
            </div>
        </div>
    </body>
    </html>
    `;

        // Configuración para enviar imágenes embebidas
        await this.emailServices.sendEmail({
            to: email,
            subject: 'Verifica tu correo electrónico',
            htmlBody: html,
            attachments: [
                {
                    filename: 'headerImage.png',
                    path: path.join(__dirname, '../../../public/images/LogoLaCarreta.png'),
                    cid: 'headerImage' // 'cid' para referenciar en el HTML
                },
                // {
                //     filename: 'footerImage.png',
                //     path: path.join(__dirname, '../../assets/images/footerImage.png'),
                //     cid: 'footerImage' // 'cid' para referenciar en el HTML
                // },
            ]
        });
    }
    //hola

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


    public async restablecerContrasena(data: { token: string; nuevaContrasena: string }) {
        try {
            // Buscar al usuario por el token y verificar expiración
            const usuario = await prisma.usuario.findFirst({
                where: {
                    resetToken: data.token,
                    resetTokenExpiracion: {
                        gt: new Date(),
                    },
                },
            });

            if (!usuario) {
                throw CustomError.badRequest('El token es inválido o ha expirado.');
            }

            // Actualizar contraseña en Firebase
            await firebaseAdmin.auth().updateUser(usuario.firebase_uid, {
                password: data.nuevaContrasena,
            });

            // Encriptar y actualizar la contraseña en la base de datos local
            const hashedPassword = bcrypAdapter.hash(data.nuevaContrasena);
            await prisma.usuario.update({
                where: { id: usuario.id },
                data: {
                    contrasena: hashedPassword,
                    actualizadoEl: new Date(),
                    resetToken: null,
                    resetTokenExpiracion: null,
                },
            });

            return { message: 'Contraseña actualizada exitosamente.' };
        } catch (error) {
            console.error('Error al restablecer la contraseña:', error);
            throw CustomError.internalServer('Error al procesar la solicitud');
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


