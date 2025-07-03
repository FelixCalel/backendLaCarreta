import type { PrismaClient } from "@prisma/client";

export async function seedAsignarRoleModuloOpcionPermiso(prisma: PrismaClient) {
    const relaciones = [
        { role_id: 1, modulo_id: 1, opcion_id: 1, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 1, opcion_id: 2, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 1, opcion_id: 3, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 1, opcion_id: 4, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 1, opcion_id: 5, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 1, opcion_id: 8, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 1, opcion_id: 10, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 2, opcion_id: 6, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 2, opcion_id: 11, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 3, opcion_id: 7, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 3, opcion_id: 11, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 1, modulo_id: 3, opcion_id: 12, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 2, modulo_id: 2, opcion_id: 6, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 2, modulo_id: 2, opcion_id: 11, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 3, modulo_id: 3, opcion_id: 7, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 3, modulo_id: 3, opcion_id: 11, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 5, modulo_id: 9, opcion_id: 13, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 6, modulo_id: 9, opcion_id: 15, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 7, modulo_id: 1, opcion_id: 4, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 9, modulo_id: 12, opcion_id: 19, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 9, modulo_id: 12, opcion_id: 21, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 9, modulo_id: 12, opcion_id: 22, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 9, modulo_id: 12, opcion_id: 20, permiso_id: 1, created_by: 1, updated_by: 1 },
        { role_id: 10, modulo_id: 13, opcion_id: 23, permiso_id: 1, created_by: 1, updated_by: 1 },
    ];

    for (const rel of relaciones) {
        const exists = await prisma.asignar_role_modulo_opcion_permiso.findFirst({
            where: {
                role_id: rel.role_id,
                modulo_id: rel.modulo_id,
                opcion_id: rel.opcion_id,
                permiso_id: rel.permiso_id,
            },
        });
        if (!exists) {
            await prisma.asignar_role_modulo_opcion_permiso.create({
                data: {
                    role_id: rel.role_id,
                    modulo_id: rel.modulo_id,
                    opcion_id: rel.opcion_id,
                    permiso_id: rel.permiso_id,
                    created_by: rel.created_by,
                    updated_by: rel.updated_by,
                },
            });
        }
    }

    console.log("✅ Asignar roles-modulos-opciones-permisos seed completos");
}
