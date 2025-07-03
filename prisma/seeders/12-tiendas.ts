import type { PrismaClient } from "@prisma/client";

export async function seedTiendas(prisma: PrismaClient) {
    const tiendas = [
        { nombre: "Torre Miraflores", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 18, zona: "Zona 11" },
        { nombre: "Torre Vista Hermosa 2", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 14, zona: "Zona 15" },
        { nombre: "Torre Antigua 3", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 4, rutaId: 12, zona: "Antigua 3" },
        { nombre: "Torrea zona 5", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 8, zona: "Zona 5" },
        { nombre: "Torre Milpas Altas", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 4, rutaId: 7, zona: "Santa Lucia" },
        { nombre: "Torre Villa Lobos", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 4, zona: "Villa Lobos" },
        { nombre: "Torre El Rodeo", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 1, zona: "El Rodeo" },
        { nombre: "Torre Plaza Madero", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 3, zona: "Plaza Madero" },
        { nombre: "Bodega Central", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 1, zona: "Zona Central" },
        { nombre: "Torre Zona 4", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 8, zona: "Zona 4" },
        { nombre: "Torre Zona 2", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 8, zona: "Zona 2" },
        { nombre: "Torre Villa Hermosa", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 13, zona: "Hermosa" },
        { nombre: "Torre San Nicolas", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 1, zona: "San Nicolas" },
        { nombre: "Torre San Lucas", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 7, zona: "Lucas" },
        { nombre: "Torre San Isidro", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 10, zona: "San Isidro" },
        { nombre: "Torre San Ignacio", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 18, zona: "Ignacio" },
        { nombre: "Torre San Cristóbal", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 4, zona: "San Cristóbal" },
        { nombre: "Torre Roosevelt", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 16, zona: "Zona Roosevelt" },
        { nombre: "Torre Proceres", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 11, zona: "Zona Proceres" },
        { nombre: "Torre Portales", desconto: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 8, zona: "Zona Portales" },
        { nombre: "Torre Plaza Villa Nueva", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 4, zona: "Villa Nueva" },
        { nombre: "Torre Plza Madero", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 18, zona: "Madero" },
        { nombre: "Torre Pinula 2", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 3, zona: "Pinula 2" },
        { nombre: "Torre Pinares", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 4, zona: "Zona Pinares" },
        { nombre: "Torre Oakland Mall", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 14, zona: "Mall" },
        { nombre: "Torre Muxbal", desconto: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 18, zona: "Zona Muxbal" },
        { nombre: "Torre Mariscal 2", desconto: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 21, zona: "Mariscal 2" },
        { nombre: "Torre Fraijanes", desconto: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 3, zona: "Fraijanes" },
        { nombre: "Torre la Quinta", desconto: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 2, rutaId: 18, zona: "Zona 7" },
        { nombre: "Torre Jocotenango", descuento: 0, estaActivo: true, usuarioCreadoPorId: null, usuarioActualizadoPorId: null, usuarioEliminadoPorId: null, deudorId: 2230, ciudadId: 4, rutaId: 12, zona: "Jocotenango" }
    ];

    for (const t of tiendas) {
        await prisma.tienda.upsert({
            where: { nombre: t.nombre },
            update: {
                descuento: t.descuento,
                estaActivo: t.estaActivo,
                usuarioCreadoPorId: t.usuarioCreadoPorId,
                usuarioActualizadoPorId: t.usuarioActualizadoPorId,
                usuarioEliminadoPorId: t.usuarioEliminadoPorId,
                deudorId: t.deudorId,
                ciudadId: t.ciudadId,
                rutaId: t.rutaId,
                zona: t.zona,
            },
            create: {
                nombre: t.nombre,
                descuento: t.descuento,
                estaActivo: t.estaActivo,
                usuarioCreadoPorId: t.usuarioCreadoPorId,
                usuarioActualizadoPorId: t.usuarioActualizadoPorId,
                usuarioEliminadoPorId: t.usuarioEliminadoPorId,
                deudorId: t.deudorId,
                ciudadId: t.ciudadId,
                rutaId: t.rutaId,
                zona: t.zona,
            },
        });
    }
    console.log("✅ Tiendas seed completos");
}
