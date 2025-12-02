import { usuarioDataSource } from "../../domain/datasources/usuario.datasource";
import { ValidateUsuarioDto } from "../../domain/dtos/socios/auth_externos/validate-usuario.dto";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { prisma } from "../../data/postgres";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { CustomError } from "../../domain/errors";
import { Usuario } from "@prisma/client";

export class UsuarioDataSourceImpl implements usuarioDataSource {

    async recuperar_clave(dto: RecuperarClaveDto): Promise<boolean> {
        const existeusuario = await prisma.usuario.findFirst({
            where: {
                correo: dto.correo
            }
        });

        if (!existeusuario) throw CustomError.badRequest('El correo no existe en el sistema.');

        try {

            return true;
        } catch (error) {
            return false;
        }
    }


    async buscarPorCorreo(correo: string): Promise<Usuario | null> {
        return await prisma.usuario.findFirst({
            where: { correo },
            include: {
                rutas: {
                    where: { estaActivo: true },
                    select: { id: true, nombre: true }
                }
            }
        });
    }

    async validarAlta(dto: ValidateUsuarioDto): Promise<boolean> {
        console.log(dto.correo);

        try {
            const altaUsuario = await prisma.usuario.update({
                where: {
                    id: dto.id,
                },
                data: {
                    correoValidado: dto.correoValidado,
                    actualizadoEl: dto.actualizadoEl,
                    estaActivo: dto.estaActivo
                },
            });

            if (!altaUsuario) {
                console.log("Hubo un error");
            }
            return true;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    console.error('Error: El USUARIO no fue encontrado.');
                } else {
                    console.error('Error de Prisma:', error.message);
                }
            } else {
                console.error('Error inesperado:', error);
            }
            throw error;
        }
    }

    async actualizarRolUsuario(userId: number, rolId: number): Promise<any> {
        try {
            const usuarioActualizado = await prisma.usuario.update({
                where: {
                    id: userId,
                },
                data: {
                    roleId: rolId,
                    actualizadoEl: new Date(),
                },
            });

            return usuarioActualizado;
        } catch (error) {
            console.error('Error al actualizar el rol del usuario:', error);
            throw new Error('Error al actualizar el rol del usuario');
        }
    }



    public async altaUsuario(dto: ValidateUsuarioDto): Promise<boolean> {
        console.log(dto.correo);

        try {
            const altaUsuario = await prisma.usuario.update({
                where: {
                    id: dto.id,
                },
                data: {
                    correoValidado: dto.correoValidado,
                },
            });

            if (!altaUsuario) {
                console.log("Hubo un error");
            }
            return true;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    console.error('Error: El USUARIO no fue encontrado.');
                } else {
                    console.error('Error de Prisma:', error.message);
                }
            } else {
                console.error('Error inesperado:', error);
            }
            throw error;
        }
    }

    public async cambiar_clave(dto: RecuperarClaveDto): Promise<boolean> {
        const existeusuario = await prisma.usuario.findFirst({
            where: {
                correo: dto.correo
            }
        });

        if (!existeusuario) throw CustomError.badRequest('El correo no existe en el sistema.');

        try {
            const cambiaclave = await prisma.usuario.update({
                where: {
                    id: existeusuario.id,
                },
                data: {
                    contrasena: dto.clave,
                },
            });

            if (!cambiaclave) throw CustomError.internalServer('Existe un inconveniente al tratar de actualizar la clave.');

            return true;
        } catch (error) {
            return false;
        }
    }

    async actualizarUsuario(id: number, data: Partial<Usuario>): Promise<Usuario | null> {
        try {
            console.log(`Actualizando usuario ${id}, avatar presente:`, data.avatar ? `SÍ (length: ${data.avatar.length})` : 'NO');
            const usuario = await prisma.usuario.update({
                where: { id },
                data: {
                    ...data,
                    actualizadoEl: new Date()
                }
            });
            return usuario;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const target = (error.meta?.target as string[]) || [];
                    const field = target.join(', ');
                    throw CustomError.badRequest(`El valor ingresado ya está en uso: ${field}`);
                }
            }
            console.error("Error al actualizar usuario:", error);
            throw error;
        }
    }

    async getUsuarioById(id: number): Promise<Usuario | null> {
        try {
            const usuario = await prisma.usuario.findUnique({
                where: { id },
                include: {
                    pais: true,
                    roles: true,
                    rutas: true,
                },
            });
            return usuario;
        } catch (error) {
            console.error("Error al obtener usuario por ID:", error);
            return null;
        }
    }
}
