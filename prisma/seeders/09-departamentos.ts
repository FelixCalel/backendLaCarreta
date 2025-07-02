import type { PrismaClient } from "@prisma/client";

export async function seedCiudades(prisma: PrismaClient) {
    const ciudades = [
        { paisId: 2, nombre: "San Salvador", estaActivo: true },
        { paisId: 1, nombre: "Sacatepéquez", estaActivo: true },
        { paisId: 1, nombre: "Peten", estaActivo: true },
        { paisId: 1, nombre: "Santa Catarina Pinula", estaActivo: true },
        { paisId: 1, nombre: "Guatemala", estaActivo: true },
    ];

    for (const c of ciudades) {
        const existente = await prisma.ciudad.findFirst({
            where: {
                paisId: c.paisId,
                nombre: c.nombre,
            }
        });
        if (!existente) {
            await prisma.ciudad.create({ data: c });
        }
    }

    console.log("✅ Semilla de ciudades completada");
}