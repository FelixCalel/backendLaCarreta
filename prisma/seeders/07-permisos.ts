import type { PrismaClient } from "@prisma/client";

export async function seedPermisos(prisma: PrismaClient) {
    const permisos = [
        {
            id: 1,
            nombre: "Permiso",
            descripcion: "El usuario puede crear",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
    ];

    await prisma.permiso.createMany({
        data: permisos,
        skipDuplicates: true,
    });

    console.log("✅ Permisos seed completos");
}
