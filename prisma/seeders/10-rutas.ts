import type { PrismaClient } from "@prisma/client";

export async function seedRutas(prisma: PrismaClient) {
    const rutas = [
        { id: 21, nombre: "Ruta 18", paisId: 1, estaActivo: true },
        { id: 18, nombre: "Sin definir", paisId: 1, estaActivo: true },
        { id: 17, nombre: "Ruta 17", paisId: 1, estaActivo: true },
        { id: 16, nombre: "Ruta 16", paisId: 1, estaActivo: true },
        { id: 15, nombre: "Ruta 15", paisId: 1, estaActivo: true },
        { id: 14, nombre: "Ruta 14", paisId: 1, estaActivo: true },
        { id: 13, nombre: "Ruta 13", paisId: 1, estaActivo: true },
        { id: 12, nombre: "Ruta 12", paisId: 1, estaActivo: true },
        { id: 11, nombre: "Ruta 11", paisId: 1, estaActivo: true },
        { id: 10, nombre: "Ruta 10", paisId: 1, estaActivo: true },
        { id: 9, nombre: "Ruta 9", paisId: 1, estaActivo: true },
        { id: 8, nombre: "Ruta 8", paisId: 1, estaActivo: true },
        { id: 7, nombre: "Ruta 7", paisId: 1, estaActivo: true },
        { id: 6, nombre: "Ruta 6", paisId: 1, estaActivo: true },
        { id: 5, nombre: "Ruta 5", paisId: 4, estaActivo: true },
        { id: 4, nombre: "Ruta 4", paisId: 2, estaActivo: true },
        { id: 3, nombre: "Ruta 3", paisId: 1, estaActivo: true },
        { id: 2, nombre: "Ruta 2", paisId: 1, estaActivo: true },
        { id: 1, nombre: "Ruta 1", paisId: 1, estaActivo: true },
    ];

    for (const r of rutas) {
        await prisma.ruta.upsert({
            where: { id: r.id },
            update: {
                nombre: r.nombre,
                paisId: r.paisId,
                estaActivo: r.estaActivo,
            },
            create: {
                id: r.id,
                nombre: r.nombre,
                paisId: r.paisId,
                estaActivo: r.estaActivo,
            },
        });
    }

    console.log("✅ Rutas seed completas");
}
