import { RegistroUsuarioDto } from "../../domain/dtos/socios/auth_externos/registro-usuario.dto";
import { Request, Response} from 'express'
import { prisma } from "../../data/postgres";
import { CustomError } from "../../domain/errors";
import { bcrypAdapter } from "../../config/bcrypt.adapter";
import { LoginUsuarioDto } from "../../domain/dtos/socios/auth_externos/login-usuario.dto";
import { JwtAdapter, envs } from "../../config";
import { EmailService } from "../services/email.services";
import { usuarioRepository } from "../../domain/repositories/usuario.repository";
import { Usuario } from "../../domain/entities/usuarios.entity";

import { UsuarioRepositoryImpl } from "../../infrastructure/repositories/usuario.repository.impl";
import { log } from "console";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { RegistroUsuarioHijoDto } from "../../domain/dtos/socios/auth_externos/registro-usuario-hijo.dto";
import { ActivarUsuarioHijoDto } from "../../domain/dtos/socios/auth_externos/activar-usuario-hijo.dto";



export class AuthExternoService {

    constructor(
        readonly emailServices: EmailService,
         readonly repository: UsuarioRepositoryImpl,
    ){}

     

   
    public async registroUsuario(registroUsuarioDto: RegistroUsuarioDto) {
        registroUsuarioDto.estado = false
        registroUsuarioDto.correo_validado = false
        registroUsuarioDto.created_at = new Date()
        registroUsuarioDto.update_at = new Date()
        registroUsuarioDto.roleId = 1
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: registroUsuarioDto.correo_electronico}})
          if(existUsuario) return CustomError.badRequest('El correo ya existe')

        try {
  
            
            // Encriptar la contraseña 
            registroUsuarioDto.password = bcrypAdapter.hash(registroUsuarioDto.password)
            console.log(registroUsuarioDto);
            //registroUsuarioDto.role = 1
            const nombreCmpleto = registroUsuarioDto.nombres + ' ' + registroUsuarioDto.apellidos
            // console.log(nombreCmpleto)
            // Email de confirmacion 
            console.log("inserta usuario")
            
            // registroUsuarioDto.estado = true;
            try {
                const usuario = await prisma.usuario.create({
                    data: registroUsuarioDto as any,
                })
                await this.sendEmailValidationLink( registroUsuarioDto.correo_electronico,nombreCmpleto)


                const { password, ...rest } = usuario
    
                return { usuario: rest,
                        token: "" };
            } catch (error) {
                console.log(error);
            }
         
           
            

           
            
                    
        } catch (error) {
            
            return   CustomError.internalServer(`${error}`)
        }

     
    }
    
    public async registroUsuarioHijo(registroUsuarioHijoDto: RegistroUsuarioHijoDto) {
        registroUsuarioHijoDto.estado = false
        registroUsuarioHijoDto.correo_validado = false
        registroUsuarioHijoDto.created_at = new Date()
        registroUsuarioHijoDto.update_at = new Date()
        registroUsuarioHijoDto.password = "temp"
        // registroUsuarioDto.roleId = 1

        console.log(registroUsuarioHijoDto)
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: registroUsuarioHijoDto.correo_electronico, parentId: registroUsuarioHijoDto.parentId}})
          if(existUsuario) return CustomError.badRequest('El correo ya existe')

        try {
  
            
         
            const nombreCmpleto = registroUsuarioHijoDto.nombres + ' ' + registroUsuarioHijoDto.apellidos
         
            console.log("inserta usuario Hijo")
          
            try {
                const usuario = await prisma.usuario.create({
                    data: registroUsuarioHijoDto as any,
                })
                await this.sendEmailValidationHijoLink( registroUsuarioHijoDto.correo_electronico,nombreCmpleto,registroUsuarioHijoDto.nombres, registroUsuarioHijoDto.apellidos)


                const { password, ...rest } = usuario
    
                return { usuario: rest,
                        token: "" };
            } catch (error) {
                console.log(error);
            }
         
           
            

           
            
                    
        } catch (error) {
            
            return   CustomError.internalServer(`${error}`)
        }

     
    } 

    public async activarUsuarioHijo(activarUsuarioHijoDto: ActivarUsuarioHijoDto) {
        activarUsuarioHijoDto.estado = true
        activarUsuarioHijoDto.correo_validado = true
        // activarUsuarioHijoDto.created_at = new Date()
        activarUsuarioHijoDto.update_at = new Date()
        // activarUsuarioHijoDto.password = "temp"
        // registroUsuarioDto.roleId = 1

        console.log(ActivarUsuarioHijoDto)
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: activarUsuarioHijoDto.correo_electronico, parentId: activarUsuarioHijoDto.parentId}})
          if(existUsuario){

                try {
        
                    activarUsuarioHijoDto.id = existUsuario.id 
                    

                
                    const nombreCmpleto = activarUsuarioHijoDto.nombres + ' ' + activarUsuarioHijoDto.apellidos
                    // Encriptar la contraseña 
                    activarUsuarioHijoDto.password = bcrypAdapter.hash(activarUsuarioHijoDto.password)
                    console.log("actualizar usuario Hijo")
                
                    try {
                        const usuarioActivo = await prisma.usuario.update({
                            where: { id: activarUsuarioHijoDto.id },
                            data: activarUsuarioHijoDto
                        })
                       // await this.sendEmailValidationHijoLink( activarUsuarioHijoDto.correo_electronico,nombreCmpleto,activarUsuarioHijoDto.nombres, activarUsuarioHijoDto.apellidos)


                        const { password, ...rest } = usuarioActivo
            
                        return { usuario: rest,
                                token: "" };
                    } catch (error) {
                        console.log(error);
                    }
                
                
                    

                
                    
                            
                } catch (error) {
                    
                    return   CustomError.internalServer(`${error}`)
                }
            } // fin del if valiar si el usuario existe     
            else{
                activarUsuarioHijoDto.estado = false
                activarUsuarioHijoDto.correo_validado = false
            }
     
    } 

    public async login(loginUsuarioDto: LoginUsuarioDto){
        const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: loginUsuarioDto.correo_electronico}})

        
            if(!existUsuario) throw  CustomError.badRequest('El correo no esta registrado en el sisetma.')
              
            const validaClave = bcrypAdapter.compare(loginUsuarioDto.password, existUsuario.password)
            if( !validaClave )   throw    CustomError.badRequest('La contraseña no conicide.')

            // Generacion de token
            const tocken = await JwtAdapter.generateToken({ id: existUsuario.id, correo: existUsuario.correo_electronico});

            if ( !tocken)  throw  CustomError.badRequest('Error al generar token')

            // Validar si confirmo el token con su correo
            const correoConfirmado =  await prisma.usuario.findFirst({ where: { correo_validado: true, id: existUsuario.id}})
            if ( !correoConfirmado)  throw  CustomError.badRequest('El usuario aun no esta de alta, revisa tu correo, da clic en en enlace para activar el ingreso.')
            
            // Validar si el usuario esa activo
            const usuarioActivo =  await prisma.usuario.findFirst({ where: { estado: true, id: existUsuario.id}})
            if ( !usuarioActivo)  throw  CustomError.badRequest('El usuario esta inactivo, por favor comunicarse con soporte IT.')

            console.log(usuarioActivo)
            const { password, ...usuarioDatos } = existUsuario
            return {
                usuario: usuarioDatos,
                token: tocken
            };
         
       

        return 'login usuario'
    }


    private sendEmailValidationLink = async (email: string, nombres: string)=> {
        const token = await JwtAdapter.generateToken( { email });
        if ( !token ) throw CustomError.internalServer('Error en configuracion de token')

        const link = `${ envs.WEBSERVICE_URL}/validate-email/${ token }`;
        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Activación de Cuenta</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                }
                .container {
                    margin: 20px;
                    padding: 20px;
                }
                a {
                    color: #007bff;
                    text-decoration: none;
                }
                .button {
                    display: inline-block;
                    padding: 10px 20px;
                    background-color: #007bff;
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 5px;
                }
            </style>
      
            <div class="container">
                <p>Hola, ${nombres}</p>
        
                <p>¡Bienvenido a la familia de Agropecuaria Popoyán! Estamos emocionados de tenerte como parte de nuestro creciente grupo de proveedores. Tu registro en nuestro Portal de Proveedores ha sido exitoso y estás a solo un paso de completar el proceso de activación de tu cuenta.</p>
        
                <p>Para activar tu cuenta y establecer tus credenciales, por favor haz clic en el siguiente enlace:</p>
        
                <p><a href="${ link }" class="button">Activar mi cuenta</a></p>
        
                <p>Este enlace es único y solo estará activo durante las próximas 48 horas. Si tienes algún problema para activar tu cuenta o si el enlace expira, no dudes en contactarnos para asistencia adicional.</p>
        
                <p>Una vez activada tu cuenta, podrás acceder a nuestro portal donde podrás gestionar tus datos, consultar oportunidades de negocio, actualizar tu información de contacto y mucho más.</p>
        
                <p>Si tienes alguna pregunta o necesitas ayuda adicional, estamos aquí para apoyarte. Puedes contactarnos a través de nuestro correo de soporte: <a href="mailto:soporte@popoyan.com.gt">soporte@popoyan.com.gt</a>.</p>
        
                <p>Gracias por unirte a nosotros y ser parte de este emocionante viaje. ¡Esperamos trabajar juntos para alcanzar nuevos éxitos!</p>
        
                <p>Saludos cordiales,</p>
        
                <p>El equipo de Agropecuaria Popoyán</p>
            </div>
        </body>
        </html>
        
         
        `;
        const options = {
            to: email,
            subject:'Validación de correo electrónico',
            htmlBody: html,
        }
        const user = await prisma.usuario.findFirst({ where: { correo_electronico: email}})
        if ( !user ) throw CustomError.badRequest('Email not exists');
    
        console.log(options)
        try {
            const isSet = await this.emailServices.sendEmail(options);
            if (!isSet) throw CustomError.internalServer('Error al enviar correo.');

        } catch (error) {
            console.error(error)
            throw CustomError.internalServer('Error al enviar correo.')
        }
       
      
       return true;
    }

    
    private sendEmailValidationHijoLink = async (email: string, nombres: string, nombre: string, apellidos: string)=> {
        const token = await JwtAdapter.generateToken( { email });
        if ( !token ) throw CustomError.internalServer('Error en configuracion de token')

        const link = `${ envs.FORNTEND_URL}/auth/activar_usuario_hijo/${ token }/${ email}/${nombre}/${apellidos}`;
        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Activación de Cuenta</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                }
                .container {
                    margin: 20px;
                    padding: 20px;
                }
                a {
                    color: #007bff;
                    text-decoration: none;
                }
                .button {
                    display: inline-block;
                    padding: 10px 20px;
                    background-color: #007bff;
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 5px;
                }
            </style>
      
            <div class="container">
                <p>Hola, ${nombres}</p>
        
                <p>¡Bienvenido a la familia de Agropecuaria Popoyán! Estamos emocionados de tenerte como parte de nuestro creciente grupo de proveedores. Tu registro en nuestro Portal de Proveedores ha sido exitoso y estás a solo un paso de completar el proceso de activación de tu cuenta.</p>
        
                <p>Para activar tu cuenta y completa los campos solicitados, por favor haz clic en el siguiente enlace:</p>
        
                <p><a href="${ link }" class="button">Activar mi cuenta</a></p>
        
                <p>Este enlace es único y solo estará activo durante las próximas 48 horas. Si tienes algún problema para activar tu cuenta o si el enlace expira, no dudes en contactarnos para asistencia adicional.</p>
        
                <p>Una vez activada tu cuenta, podrás acceder a nuestro portal donde podrás gestionar tus datos, consultar oportunidades de negocio, actualizar tu información de contacto y mucho más.</p>
        
                <p>Si tienes alguna pregunta o necesitas ayuda adicional, estamos aquí para apoyarte. Puedes contactarnos a través de nuestro correo de soporte: <a href="mailto:soporte@popoyan.com.gt">soporte@popoyan.com.gt</a>.</p>
        
                <p>Gracias por unirte a nosotros y ser parte de este emocionante viaje. ¡Esperamos trabajar juntos para alcanzar nuevos éxitos!</p>
        
                <p>Saludos cordiales,</p>
        
                <p>El equipo de Agropecuaria Popoyán</p>
            </div>
        </body>
        </html>
        
         
        `;
        const options = {
            to: email,
            subject:'Activación de cuenta',
            htmlBody: html,
        }
        const user = await prisma.usuario.findFirst({ where: { correo_electronico: email}})
        if ( !user ) throw CustomError.badRequest('Email not exists');
    
        console.log(options)
        try {
            const isSet = await this.emailServices.sendEmail(options);
            if (!isSet) throw CustomError.internalServer('Error al enviar correo.');

        } catch (error) {
            console.error(error)
            throw CustomError.internalServer('Error al enviar correo.')
        }
       
      
       return true;
    }

    public validateEmail = async(token:string) => {

        const payload = await JwtAdapter.validateToken(token);
        if ( !payload ) throw CustomError.unauthorized('Invalido token');
    
        const { email } = payload as { email: string };
        if ( !email ) throw CustomError.internalServer('Email not in token');
    
        const user = await prisma.usuario.findFirst({ where: { correo_electronico: email}})
        if ( !user ) throw CustomError.internalServer('Email not exists');

       
        user.estado = true;
        user.correo_validado = true;
        const resultado = await this.repository.validarAlta(user)
        console.log(resultado)
    
       
       
    
        return true;
      }


     
  public async  cambio_clave_email(this: any, recuperarClaveDto: RecuperarClaveDto){
    const correo = recuperarClaveDto.correo_electronico;

    const existUsuario = await prisma.usuario.findFirst({ where: { correo_electronico: recuperarClaveDto.correo_electronico}})
    if( !existUsuario) throw CustomError.badRequest('El correo no existe')
   
        const token = await JwtAdapter.generateToken( {correo});
        if ( !token ) throw CustomError.internalServer('Error en configuracion de token')

        const link = `${ envs.FORNTEND_URL}/auth/cambiar_clave/${ token }/${existUsuario.correo_electronico}`;
        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Activación de Cuenta</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                }
                .container {
                    margin: 20px;
                    padding: 20px;
                }
                a {
                    color: #007bff;
                    text-decoration: none;
                }
                .button {
                    display: inline-block;
                    padding: 10px 20px;
                    background-color: #007bff;
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 5px;
                }
            </style>
      
            <div class="container">
                <p>Estimado/a, ${existUsuario.nombres} ${existUsuario.apellidos}</p>
        
                <p>Recibes este correo porque has solicitado restablecer tu contraseña en Portal de proveedores Popoyán. Si no has realizado esta solicitud, puedes ignorar este mensaje de correo electrónico con total seguridad.</p>
                <p>Para continuar con el proceso de recuperación de contraseña, por favor sigue el enlace proporcionado a continuación:</p>
                <p><a href=${link} style="background-color: #007bff; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 3px;">Recuperar contraseña</a></p>
                <p>Si el enlace no funciona, cópialo y pégalo en la barra de direcciones de tu navegador web.</p>
                <p>Ten en cuenta que este enlace es temporal y caducará en 24 horas. Si no completas el proceso de recuperación de contraseña dentro de este período, deberás solicitar un nuevo enlace de recuperación de contraseña.</p>
                <p>Por motivos de seguridad, te recomendamos elegir una contraseña segura y única que no hayas utilizado en otros servicios en línea.</p>
                <p>Si necesitas ayuda adicional o tienes alguna pregunta, no dudes en ponerte en contacto con nuestro equipo de soporte técnico.</p>
                <p>Gracias,</p>
               
        
                <p>El equipo de Agropecuaria Popoyán</p>
    
        
         
        `;
        const options = {
            to: existUsuario.correo_electronico,
            subject:`Recuperación de contraseña para tu cuenta en ${existUsuario.nombres} ${existUsuario.apellidos}`,
            htmlBody: html,
        }
        const user = await prisma.usuario.findFirst({ where: { correo_electronico: recuperarClaveDto.correo_electronico}})
        if ( !user ) throw CustomError.badRequest('Email not exists');
    
        console.log(options)
        try {
            const isSet = await this.emailServices.sendEmail(options);
            if (!isSet) throw CustomError.internalServer('Error al enviar correo.');

        } catch (error) {
            console.error(error)
            throw CustomError.internalServer('Error al enviar correo.')
        }
       
      
       return true;
    

    }

    public async  cambio_clave(this: any, recuperarClaveDto: RecuperarClaveDto){
        
        const {correo_electronico, token, clave} = recuperarClaveDto;
        const user = await prisma.usuario.findFirst({
                                        where: {
                                                correo_electronico: correo_electronico
                                        }
                                    });
         if(!user) throw CustomError.badRequest('El correo no existe.')
         const fechahoy = new Date()
         const tokenNuevo = await bcrypAdapter.hash(clave)
         
         const payload = await JwtAdapter.validateToken(token);
         if ( !payload ) throw CustomError.unauthorized('Invalido token');

         const cambio = await prisma.usuario.update({ where: { id: user.id }, data: { password: tokenNuevo!, update_at: fechahoy } });
         console.log(cambio);
         
         if(!cambio)  throw CustomError.badRequest('No fue posible hacer cambio de contraseña')
         
         return true;
                                     

    
    }
    public async lista_usuarios(id: number){
       
    try {
        if(id){
            const usuarios = await prisma.usuario.findMany({
                where: {parentId: id},
                select: {
                    id:true,
                    correo_electronico: true,
                    nombres: true,
                    apellidos: true,
                    estado: true,
                    parentId: true,
                    roleId: true

                }
                })
        return usuarios
        }
        else{
            return CustomError.badRequest('Es necesario enviar identificador de usuario.')
        }
    }catch(error){
        return CustomError.badRequest('Es necesario enviar identificador de usuario.')
    }

       

    }
    
    
    
}
