import type { PrismaClient } from "@prisma/client";

export async function seedRoles(prisma: PrismaClient) {
    const roles = [
        {
            id: 1,
            nombre: "Admin",
            descripcion: "El Super Admin",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 2,
            nombre: "Usuario",
            descripcion: "Usuario normal",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 3,
            nombre: "Ventas",
            descripcion: "Encargado de Ventas",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 5,
            nombre: "Compras",
            descripcion: "Para realizar compras",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 7,
            nombre: "QA",
            descripcion: "Encargado de realizar el control de calidad de los productos",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 6,
            nombre: "Supervisor",
            descripcion: "Jefe de compras encargado de supervisar las compras realizadas",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 8,
            nombre: "Rol Ejemplo",
            descripcion: "Rol de prueba",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 9,
            nombre: "Supervisor producción",
            descripcion: "Es el supervisor de producción",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
        {
            id: 10,
            nombre: "Encargado de área",
            descripcion: "Encargados de mesa del area de produccion",
            estado: true,
            created_by: 1,
            updated_by: 1,
        },
    ];

    await prisma.role.createMany({
        data: roles,
        skipDuplicates: true,
    });

    console.log("✅ Roles seed completos");
}
