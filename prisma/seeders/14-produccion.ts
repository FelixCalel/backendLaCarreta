
import { PrismaClient } from "@prisma/client";

export const seedProduccion = async (prisma: PrismaClient) => {
    console.log("🌱 Sembrando Módulo de Producción...");

    const proceso = await prisma.proceso.upsert({
        where: { id: 2 },
        update: {
            name: "Produccion",
            state: true,
            create_by: 1,
        },
        create: {
            id: 2,
            name: "Produccion",
            state: true,
            create_by: 1,
        },
    });

    console.log("Proceso 'Producción' asegurado.");

    const stages = [
        {
            id: 1,
            nombre: "Orden Pedido",
            anterior: 0,
            siguiente: 2,
            orden: 1,
        },
        {
            id: 2,
            nombre: "Despacho",
            anterior: 1,
            siguiente: 3,
            orden: 2,
        },
        {
            id: 3,
            nombre: "Carga SAP",
            anterior: 2,
            siguiente: 4,
            orden: 3,
        },
        {
            id: 4,
            nombre: "Exportado",
            anterior: 3,
            siguiente: 0,
            orden: 4,
        },
    ];

    for (const stage of stages) {
        await prisma.etapa.upsert({
            where: { id: stage.id },
            update: {
                nombre: stage.nombre,
                proceso_id: proceso.id,
                anterior: stage.anterior,
                siguiente: stage.siguiente,
                orden: stage.orden,
                estado: true,
            },
            create: {
                id: stage.id,
                nombre: stage.nombre,
                proceso_id: proceso.id,
                anterior: stage.anterior,
                siguiente: stage.siguiente,
                orden: stage.orden,
                estado: true,
                create_by: 1,
            },
        });
    }

    console.log("Etapas 1-4 aseguradas.");

    const unidades = ["KG", "LB", "UNIDAD", "CAJA"];
    for (const u of unidades) {
        await prisma.prod_unidad_medida.upsert({
            where: { id: unidades.indexOf(u) + 1 },
            update: { unidad: u, state: true },
            create: { unidad: u, state: true, create_by: 1 },
        });
    }
    console.log("Unidades aseguradas.");

    await prisma.prod_almacen.upsert({
        where: { name: "Principal" },
        update: { state: true },
        create: { name: "Principal", state: true, create_by: 1 },
    });
    console.log("Almacén 'Principal' asegurado.");

    const defaultOption = await prisma.opcion.findFirst();
    if (defaultOption) {
        const area = await prisma.prod_area.upsert({
            where: { id: 1 },
            update: { state: true },
            create: {
                id: 1,
                encargado_id: 1,
                opcion_id: defaultOption.id,
                state: true,
                create_by: 1
            }
        });
        console.log("Área 'Default' asegurada.");

        await prisma.prod_mesa.upsert({
            where: { id: 1 },
            update: { name: "Mesa 1", state: true },
            create: {
                id: 1,
                name: "Mesa 1",
                descripcion: "Mesa General",
                state: true,
                create_by: 1
            }
        });
        console.log(" Mesa 'Mesa 1' asegurada.");

        const asignacion = await prisma.prod_asignacion_area_mesa.findFirst({
            where: { id_area: area.id, id_mesa: 1 }
        });

        if (!asignacion) {
            await prisma.prod_asignacion_area_mesa.create({
                data: {
                    id_area: area.id,
                    id_mesa: 1,
                    state: true,
                    create_by: 1
                }
            });
            console.log(" Mesa asignada a Área.");
        }
    }

};
