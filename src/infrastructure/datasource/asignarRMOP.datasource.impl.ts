import { prisma } from "../../data/postgres";
import { CrearAsignacionRMOPDto } from "../../domain/dtos/AsignarRoleModuloOpcionesPermisos/crear-asignacionRMOP.dto";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { AsignarRoleOpcionPermiso } from "../../domain/entities/asignar_role_modulo_opcion_permiso.entity";
import { ActualizarAsignarRMOPDto } from "../../domain/dtos/AsignarRoleModuloOpcionesPermisos/update-asignacionRMOP.dto";


export class AsignarRMOPDataSourceImpl implements AsignarRMOPDataSourceImpl {


    async crear(crearAsignarRMOPDto: CrearAsignacionRMOPDto): Promise<AsignarRoleOpcionPermiso> {

        try {

            const existente = await prisma.asignar_role_modulo_opcion_permiso.findFirst({
                where: {
                    role_id: Number((crearAsignarRMOPDto as any).role_id),
                    modulo_id: Number((crearAsignarRMOPDto as any).modulo_id),
                    opcion_id: Number((crearAsignarRMOPDto as any).opcion_id),
                    permiso_id: Number((crearAsignarRMOPDto as any).permiso_id),
                }
            });

            if (existente) {
                return AsignarRoleOpcionPermiso.fromObject(existente);
            }

            const asignarmO = await prisma.asignar_role_modulo_opcion_permiso.create({
                data: crearAsignarRMOPDto as any,
            })

            console.log(asignarmO)

            return AsignarRoleOpcionPermiso.fromObject(asignarmO);

        } catch (error) {

            console.error(error);
            throw new Error(`No se pudo crear la asignacion de modulo opcion permisos: ${error}`);
        }
    }


    async getValidarUsuario(id: number, rutaId: string): Promise<boolean> {
        try {
            const usuario = await prisma.usuario.findUnique({
                where: { id },
                select: { roleId: true },
            });

            const role = await prisma.role.findUnique({

                where: { id: usuario?.roleId },
            });

            if (!usuario || !usuario.roleId) {
                throw new Error(`Usuario con ID ${id} no encontrado o sin rol asignado.`);
            }

            const asignacion = await prisma.asignar_role_modulo_opcion_permiso.findFirst({
                where: {
                    role_id: role?.id,
                    opcion_id: parseInt(rutaId),
                    opcion: {
                    },
                },
            });

            return !!asignacion;
        } catch (error: any) {
            console.error(`Error al validar la ruta: ${error.message}`);
            throw new Error(`Error al validar la ruta: ${error.message}`);
        }
    }


    public async update(dto: ActualizarAsignarRMOPDto): Promise<AsignarRoleOpcionPermiso> {
        console.log(dto.id);

        try {
            const updateasingarmO = await prisma.asignar_role_modulo_opcion_permiso.update({
                where: { id: dto.id },
                data: dto.values
            });

            console.log(updateasingarmO);
            return AsignarRoleOpcionPermiso.fromObject(updateasingarmO);
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                if (error.code === 'P2025') {
                    // Manejar el error "Registro no encontrado"
                    console.error('Error: La Asignacion no fue encontrada.');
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


    async listar(): Promise<AsignarRoleOpcionPermiso[]> {

        const datosBD = await prisma.asignar_role_modulo_opcion_permiso.findMany({
            include: {
                Role: true,
                modulo: true,
                opcion: true,
                permiso: true,
            }
        });
        console.log("bd: ", datosBD);
        const datos = datosBD.map((asigarPermisos: { [key: string]: any; }) => AsignarRoleOpcionPermiso.fromObject(asigarPermisos));
        console.log("datos: ", datos);

        return datos;
    }
    async getId(id: number): Promise<AsignarRoleOpcionPermiso> {

        const modulo = await prisma.asignar_role_modulo_opcion_permiso.findMany({

            where: {
                id
            }
        });
        return AsignarRoleOpcionPermiso.fromObject(modulo);

    }


    async getAsignacionPermisoRMOP(id: number): Promise<AsignarRoleOpcionPermiso[]> {

        /** buscar role de usuario */
        const usuario = await prisma.usuario.findMany({
            where: {
                id
            },

        });


        const modulo = await prisma.asignar_role_modulo_opcion_permiso.findMany({

            where: {
                role_id: usuario[0].roleId
            },
            include: {
                Role: true,
                modulo: true,
                opcion: true,
                permiso: true,
            }
        });

        const datos = modulo.map((md: { [key: string]: any; }) => AsignarRoleOpcionPermiso.fromObject(md));

        return datos;

    }

    async getAsignacionPermisosRMOP(id: number): Promise<AsignarRoleOpcionPermiso[]> {
        const usuario = await prisma.usuario.findUnique({
            where: { id },
            select: { roleId: true },
        });

        if (!usuario || !usuario.roleId) {
            throw new Error(`Usuario con ID ${id} no encontrado o sin rol asignado.`);
        }

        const asignaciones = await prisma.asignar_role_modulo_opcion_permiso.findMany({
            where: {
                role_id: usuario.roleId
            },
            include: {
                Role: true,
                modulo: true,
                opcion: true,
                permiso: true,
            }
        });

        return asignaciones.map((asignacion: { [key: string]: any; }) => AsignarRoleOpcionPermiso.fromObject(asignacion));
    }

    async eliminar(id: number): Promise<void> {
        try {
            await prisma.asignar_role_modulo_opcion_permiso.delete({
                where: { id }
            });
        } catch (error) {
            const err = error as Error;
            throw new Error(`No se pudo eliminar la asignación con ID ${id}: ${err.message}`);
        }

    }


}