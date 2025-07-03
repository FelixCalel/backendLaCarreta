import type { PrismaClient } from "@prisma/client";

export async function seedAsignarOpcionModulo(prisma: PrismaClient) {
    const relaciones = [
        { modulo_id: 1, opcion_id: 1, created_by: 1, updated_by: 1 },
        { modulo_id: 1, opcion_id: 2, created_by: 1, updated_by: 1 },
        { modulo_id: 1, opcion_id: 3, created_by: 1, updated_by: 1 },
        { modulo_id: 1, opcion_id: 4, created_by: 1, updated_by: 1 },
        { modulo_id: 1, opcion_id: 5, created_by: 1, updated_by: 1 },
        { modulo_id: 2, opcion_id: 6, created_by: 1, updated_by: 1 },
        { modulo_id: 2, opcion_id: 11, created_by: 1, updated_by: 1 },
        { modulo_id: 1, opcion_id: 8, created_by: 1, updated_by: 1 },
        { modulo_id: 1, opcion_id: 10, created_by: 1, updated_by: 1 },
        { modulo_id: 3, opcion_id: 7, created_by: 1, updated_by: 1 },
        { modulo_id: 3, opcion_id: 11, created_by: 1, updated_by: 1 },
        { modulo_id: 3, opcion_id: 12, created_by: 1, updated_by: 1 },
        { modulo_id: 9, opcion_id: 13, created_by: 1, updated_by: 1 },
        { modulo_id: 9, opcion_id: 14, created_by: 1, updated_by: 1 },
        { modulo_id: 9, opcion_id: 15, created_by: 1, updated_by: 1 },
        { modulo_id: 1, opcion_id: 16, created_by: 1, updated_by: 1 },
        { modulo_id: 11, opcion_id: 17, created_by: 1, updated_by: 1 },
        { modulo_id: 12, opcion_id: 18, created_by: 1, updated_by: 1 },
        { modulo_id: 12, opcion_id: 19, created_by: 1, updated_by: 1 },
        { modulo_id: 12, opcion_id: 20, created_by: 1, updated_by: 1 },
        { modulo_id: 12, opcion_id: 21, created_by: 1, updated_by: 1 },
        { modulo_id: 12, opcion_id: 22, created_by: 1, updated_by: 1 },
        { modulo_id: 13, opcion_id: 23, created_by: 1, updated_by: 1 },
    ];

    await prisma.asignar_opcion_modulo.createMany({
        data: relaciones,
        skipDuplicates: true,
    });

    console.log("✅ Asignar opciones a módulos seed completos");
}
