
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

    const defaultOption = await prisma.opcion.findUnique({ where: { id: 18 } });
    if (defaultOption) {
        const area = await prisma.prod_area.upsert({
            where: { id: 1 },
            update: { state: true, opcion_id: 18 },
            create: {
                id: 1,
                encargado_id: 1,
                opcion_id: 18,
                state: true,
                create_by: 1
            }
        });
        console.log("Área 'Default' asegurada con opción 18.");

        const mesasData = [
            { id: 1, name: "Mesa 1", descripcion: "Mesa General" },
            { id: 2, name: "Mesa 2", descripcion: "Mesa de Preparacion" },
            { id: 3, name: "Mesa 3", descripcion: "Mesa Empaque" },
            { id: 4, name: "Mesa 4", descripcion: "Mesa Verificacion" },
            { id: 5, name: "Mesa 5", descripcion: "Mesa Extra" },
        ];

        for (const mesa of mesasData) {
            await prisma.prod_mesa.upsert({
                where: { id: mesa.id },
                update: { name: mesa.name, descripcion: mesa.descripcion, state: true },
                create: {
                    id: mesa.id,
                    name: mesa.name,
                    descripcion: mesa.descripcion,
                    state: true,
                    create_by: 1
                }
            });

            // Asignamos Mesa 1 al area inicial por defecto para demostración
            if (mesa.id === 1) {
                const asignacion = await prisma.prod_asignacion_area_mesa.findFirst({
                    where: { id_area: area.id, id_mesa: mesa.id }
                });

                if (!asignacion) {
                    await prisma.prod_asignacion_area_mesa.create({
                        data: {
                            id_area: area.id,
                            id_mesa: mesa.id,
                            state: true,
                            create_by: 1
                        }
                    });
                    console.log(` Mesa ${mesa.name} asignada a Área.`);
                }
            }
        }
        console.log(" Mesas 1 a 5 aseguradas.");
    }

};
