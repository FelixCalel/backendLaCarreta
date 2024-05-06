
import { usuarioDataSource } from "../../domain/datasources/usuario.datasource";
import { ValidateUsuarioDto } from "../../domain/dtos/socios/auth_externos/validate-usuario.dto";
import { Usuario, Usuario as usu } from "../../domain/entities/usuarios.entity";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { prisma } from "../../data/postgres";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { CustomError } from "../../domain/errors";




export class UsuarioDataSourceImpl implements usuarioDataSource{
    async recuperar_clave(dto: RecuperarClaveDto): Promise<boolean> {
        const existeusuario = await prisma.usuario.findFirst(
            {
                where: {
                    correo_electronico: dto.correo_electronico
                }
            }
        )
        if ( !existeusuario) throw CustomError.badRequest('El correo no existe en el sistema.')
    
    try {
        // const cambiaclave  = await prisma.usuario.update({
        //     where: {
        //         id: existeusuario.id, // Esto asume que correo_electronico es aceptado como unique
        //     },
        //     data: {
        //         password: dto.clave,
        
             
        //     },
        // });

        // if(!cambiaclave) throw CustomError.internalServer('Existe un inconveniente al tratar de actualizar clave.')


        return true;
        

    

    }catch(error){

     return false;
    }
    }

    async validarAlta(dto: ValidateUsuarioDto): Promise<boolean> {
        console.log(dto.correo_electronico);
    
        try {
            const altaUsuario = await prisma.usuario.update({
                where: {
                    id: dto.id, // Esto asume que correo_electronico es aceptado como unique
                },
                data: {
                    correo_validado: dto.correo_validado,
                    update_at: dto.update_at,
                    estado: dto.estado
                },
            });
            
    
            if (!altaUsuario) { console.log("hubo un error ")}
            return true; 
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                if (error.code === 'P2025') {
                    // Manejar el error "Registro no encontrado"
                    console.error('Error: El USUARIO no fue encontrado.');
                } else {
                    // Manejar otros errores de Prisma
                    console.error('Error de Prisma:', error.message);
                }
            } else {
                // Manejar otros tipos de errores
                console.error('Error inesperado:', error);
            }
            // Aquí puedes decidir cómo quieres manejar el error.
            // Por ejemplo, podrías lanzar el error, retornar `null`, o retornar un objeto de error personalizado.
            throw error; // O manejar de otra manera
        }
    }
  

    public async altaUsuario(dto: ValidateUsuarioDto): Promise<boolean> {
        console.log(dto.correo_electronico);
    
        try {
            const altaUsuario = await prisma.usuario.update({
                where: {
                    id: dto.id, // Esto asume que correo_electronico es aceptado como unique
                },
                data: {
                    correo_validado: dto.correo_validado,
                },
            });
            
    
            if (!altaUsuario) { console.log("hubo un error ")}
            return  true
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                if (error.code === 'P2025') {
                    // Manejar el error "Registro no encontrado"
                    console.error('Error: El USUARIO no fue encontrado.');
                } else {
                    // Manejar otros errores de Prisma
                    console.error('Error de Prisma:', error.message);
                }
            } else {
                // Manejar otros tipos de errores
                console.error('Error inesperado:', error);
            }
            // Aquí puedes decidir cómo quieres manejar el error.
            // Por ejemplo, podrías lanzar el error, retornar `null`, o retornar un objeto de error personalizado.
            throw error; // O manejar de otra manera
        }
    }

    public async cambiar_clave(dto: RecuperarClaveDto): Promise<Boolean>{
            const existeusuario = await prisma.usuario.findFirst(
                {
                    where: {
                        correo_electronico: dto.correo_electronico
                    }
                }
            )
            if ( !existeusuario) throw CustomError.badRequest('El correo no existe en el sistema.')
        
        try {
            const cambiaclave  = await prisma.usuario.update({
                where: {
                    id: existeusuario.id, // Esto asume que correo_electronico es aceptado como unique
                },
                data: {
                    password: dto.clave,
            
                 
                },
            });

            if(!cambiaclave) throw CustomError.internalServer('Existe un inconveniente al tratar de actualizar clave.')


            return true;
            

        

        }catch(error){

         return false;
        }

    } // fin de recuperar clave.

}// fin de classe