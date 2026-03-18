import { usuarioDataSource } from "../../domain/datasources/usuario.datasource";
import { ValidateUsuarioDto } from "../../domain/dtos/socios/auth_externos/validate-usuario.dto";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { UsuarioRepository } from "../../domain/repositories/usuario.repository";
import { Usuario } from "../../domain/entities/usuarios.entity";
import { PrismaClient } from "@prisma/client";
import { prismaClientOptions } from "../../config/prisma-client-options";

export const prisma = new PrismaClient(prismaClientOptions);



export class UsuarioRepositoryImpl implements UsuarioRepository {

    constructor(
        private readonly datasoruce: usuarioDataSource
    ) { }
    getAll(): Promise<Usuario[]> {
        throw new Error("Method not implemented.");
    }
    async recuperar_clave(dto: RecuperarClaveDto): Promise<boolean> {
        return await this.datasoruce.recuperar_clave(dto);
    }


    async validarAlta(dto: ValidateUsuarioDto): Promise<boolean> {
        return await this.datasoruce.validarAlta(dto);

    }

    async buscarPorCorreo(correo: string): Promise<Usuario | null> {
        const raw = await this.datasoruce.buscarPorCorreo(correo);
        return raw ? new Usuario(raw) : null;
    }

    async actualizarRolUsuario(userId: number, rolId: number): Promise<Usuario | null> {
        try {
            const usuario = await prisma.usuario.update({
                where: {
                    id: userId,
                },
                data: {
                    roleId: rolId,
                },
                select: {
                    id: true,
                    nombre: true,
                    apellido: true,
                    correo: true,
                    contrasena: true,
                    telefono: true,
                    creadoEl: true,
                    actualizadoEl: true,
                    firebase_uid: true,
                    estaActivo: true,
                },
            });

            return usuario ? new Usuario(usuario) : null;
        } catch (error) {
            console.error("Error al actualizar el rol del usuario:", error);
            throw error;
        }
    }

    async actualizarUsuario(id: number, data: Partial<Usuario>): Promise<Usuario | null> {
        const raw = await this.datasoruce.actualizarUsuario(id, data);
        return raw ? new Usuario(raw) : null;
    }

    async getUsuarioById(id: number): Promise<Usuario | null> {
        const raw = await this.datasoruce.getUsuarioById(id);
        return raw ? new Usuario(raw) : null;
    }

}