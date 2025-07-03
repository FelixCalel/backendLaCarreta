import type { PrismaClient } from "@prisma/client";

export async function seedTiposEstado(prisma: PrismaClient) {
    const tipos = [
        { nombre: "Creado", descripcion: "Sin procesar" },
        { nombre: "En Proceso", descripcion: "En camino" },
        { nombre: "Aprobado", descripcion: "Pedido aprobado " },
        { nombre: "Cancelado", descripcion: "Pedido cancelado" },
        { nombre: "Exportado", descripcion: "Pedido exportado a SAP" },
        { nombre: "Produccion", descripcion: "Se empieza a registrar en las tablas" },
    ];
    for (const t of tipos) {
        await prisma.tipoEstado.upsert({
            where: { nombre: t.nombre },
            update: {},
            create: t,
        });
    }
    console.log("✅ Tipos de estado seed completos");
}
