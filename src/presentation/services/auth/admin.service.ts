import { prisma } from "../../../data/postgres";
import { BuscarUsuariosDto } from "../../../domain/dtos/socios/auth_externos/buscar-usuario.dto";
import { UsuarioRepositoryImpl } from "../../../infrastructure/repositories/usuario.repository.impl";

export class AdminService {
    constructor(
        private readonly usuarioRepository: UsuarioRepositoryImpl
    ) { }

    public async lista_usuarios(buscarUsuariosDto: BuscarUsuariosDto) {
        const usuarios = await prisma.usuario.findMany({
            where: {
            },
            include: {
                rutas: true,
            },
        });

        const total = await prisma.usuario.count({
            where: {
            },
        });
        const page = buscarUsuariosDto.page;
        const limit = buscarUsuariosDto.limit;

        return { usuarios, total, page, limit };
    }

    public async actualizarEstadoUsuario(id: number, estaActivo: boolean) {
        try {
            const usuario = await prisma.usuario.findUnique({ where: { id } });
            if (!usuario) {
                throw new Error("Usuario no encontrado");
            }

            const usuarioActualizado = await prisma.usuario.update({
                where: { id },
                data: { estaActivo, actualizadoEl: new Date() },
            });

            return usuarioActualizado;
        } catch (error) {
            console.error("Error al actualizar el estado del usuario:", error);
            throw new Error("Error al actualizar el estado del usuario");
        }
    }

    public async actualizarRolDeUsuario(userId: number, rolId: number) {
        try {
            const usuarioActualizado =
                await this.usuarioRepository.actualizarRolUsuario(userId, rolId);
            return usuarioActualizado;
        } catch (error) {
            console.error("Error al actualizar el rol del usuario:", error);
            throw new Error("Error al actualizar el rol");
        }
    }

    public async asignarRutasAUsuario(userId: number, rutaId: number[]) {
        try {
            const usuarioExiste = await prisma.usuario.findUnique({
                where: { id: userId },
            });
            if (!usuarioExiste) {
                throw new Error("El usuario no existe");
            }

            const usuarioActualizado = await prisma.usuario.update({
                where: { id: userId },
                data: {
                    rutas: {
                        set: rutaId.map((rutaId) => ({ id: rutaId })),
                    },
                },
                include: { rutas: true },
            });

            return usuarioActualizado;
        } catch (error) {
            console.error("Error al asignar las rutas al usuario:", error);
            throw new Error("Error al asignar las rutas al usuario.");
        }
    }

    public async desasignarRutasDeUsuario(userId: number, rutaId: number[]) {
        try {
            const usuarioExiste = await prisma.usuario.findUnique({
                where: { id: userId },
            });
            if (!usuarioExiste) {
                throw new Error("El usuario no existe");
            }

            const usuarioActualizado = await prisma.usuario.update({
                where: { id: userId },
                data: {
                    rutas: {
                        disconnect: rutaId.map((id) => ({ id })),
                    },
                },
                include: { rutas: true },
            });

            return usuarioActualizado;
        } catch (error) {
            console.error("Error al desasignar las rutas al usuario:", error);
            throw new Error("Error al desasignar las rutas al usuario.");
        }
    }

    public async obtenerDatosPorCorreo(email: string) {
        const usuario = await prisma.usuario.findFirst({
            where: { correo: email },
            include: {
                rutas: {
                    where: { estaActivo: true },
                    select: { id: true, nombre: true },
                },
            },
        });

        if (!usuario) return null;

        const { contrasena, ...usuarioSinPass } = usuario;
        return usuarioSinPass;
    }

    public async actualizarUsuario(id: number, data: any) {
        try {
            const usuario = await prisma.usuario.update({
                where: { id },
                data: data
            });
            const { contrasena, ...rest } = usuario;
            return rest;
        } catch (error) {
            console.error("Error al actualizar usuario:", error);
            throw new Error("Error al actualizar el usuario");
        }
    }

    public async obtenerUsuarioPorId(id: number) {
        const usuario = await prisma.usuario.findUnique({
            where: { id },
            include: {
                rutas: true,
                roles: true
            }
        });

        if (!usuario) return null;
        const { contrasena, ...rest } = usuario;
        return rest;
    }
}

