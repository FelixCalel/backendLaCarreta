import { prisma } from "../../../data/postgres";
import { CustomError } from "../../../domain/errors/custom.error";
import { LineaTiempoDataSource } from "../../../domain/datasources/lineaTeimpo.datasource";
//import { generateTrazabilidadTx } from "../../../presentation/middleware/trazabilidad";

export class LineaTiempoDataSourceImpl implements LineaTiempoDataSource {
    async procesarPedidosEstado5(): Promise<{ procesados: number; errores: string[] }> {
        const pedidos = await prisma.pedido.findMany({
            where: { estadoId: 5 },
            include: { detallesPedido: true },
        });

        if (!pedidos.length) {
            return { procesados: 0, errores: [] };
        }

        let procesados = 0;
        const errores: string[] = [];

        for (const pedido of pedidos) {
            try {
                await prisma.$transaction(async (tx) => {
                    //const traz = await generateTrazabilidadTx(tx, pedido.deudorId);
                    await tx.proceso_etapa.create({
                        data: {
                            etapa_id: 1,
                            pedido_id: pedido.id,
                            usuario_id: pedido.usuarioId ?? 1,
                            comentario: "Cambio automático 5 → 6",
                            estado: true,
                            create_by: pedido.usuarioId ?? 1,
                        },
                    });

                    const detalles = pedido.detallesPedido;

                    await tx.proceso_etapa_detalle_Pedido.createMany({
                        data: detalles.map((d) => ({
                            etapa_id: 1,
                            detalleOrden_id: d.id,
                            usuario_id: pedido.usuarioId ?? 1,
                            comentario: `Producto ${d.productoId} ×${d.cantidad}`,
                            estado: true,
                            create_by: pedido.usuarioId ?? 1,
                        })),
                        skipDuplicates: true,
                    });

                    const asignaciones = await tx.prod_asignacion_area.findMany({
                        where: {
                            productoId: { in: detalles.map((d) => d.productoId) },
                            state: true,
                        },
                    });

                    for (const d of detalles) {
                        const asignacion = asignaciones.find((a) => a.productoId === d.productoId);

                        const idAsigArea = asignacion ? asignacion.id : 1;

                        await tx.prod_pedido_produccion.create({
                            data: {
                                id_asigArea: idAsigArea,
                                cantidadUnidad: d.cantidad,
                                id_unidadMedida: 1,
                                id_detallePedido: d.id,
                                create_by: pedido.usuarioId ?? 1,
                                state: true,
                                completo: false,
                                despacho: 0,
                                faltante: 0,
                                //trazabilidad_Prod: traz,
                            },
                        });
                    }

                    await tx.pedido.update({
                        where: { id: pedido.id },
                        data: { estadoId: 6 },
                    });
                });

                procesados++;
            } catch (err) {
                console.error(`Pedido ${pedido.id} falló:`, err);
                errores.push(`Pedido ${pedido.id}: ${err instanceof Error ? err.message : err}`);
            }
        }

        return { procesados, errores };
    }

    async avanzarEtapa(pedidoId: number, usuarioId: number, comentario?: string, fechaOrden?: string) {
        return prisma.$transaction(async (tx) => {
            const etapaActual = await tx.proceso_etapa.findFirst({
                where: { pedido_id: pedidoId, estado: true },
                orderBy: { id: "desc" },
            });
            if (!etapaActual)
                throw new Error(`Pedido ${pedidoId} no tiene etapa activa`);

            const etapaSiguiente = await tx.etapa.findFirst({
                where: { anterior: etapaActual.etapa_id, estado: true },
            });
            if (!etapaSiguiente)
                throw new Error("No hay una siguiente etapa definida");

            await tx.proceso_etapa.update({
                where: { id: etapaActual.id },
                data: { estado: false, update_by: usuarioId },
            });

            await tx.proceso_etapa.create({
                data: {
                    etapa_id: etapaSiguiente.id,
                    pedido_id: pedidoId,
                    usuario_id: usuarioId,
                    comentario: `Avance automático a «${etapaSiguiente.nombre}»`,
                    estado: true,
                    create_by: usuarioId,
                },
            });

            const detalles = await tx.detalleOrden.findMany({
                where: { pedidoId },
                select: { id: true },
            });

            await tx.proceso_etapa_detalle_Pedido.updateMany({
                where: { detalleOrden_id: { in: detalles.map((d) => d.id) }, estado: true },
                data: { estado: false, update_by: usuarioId },
            });

            await tx.proceso_etapa_detalle_Pedido.createMany({
                data: detalles.map((d) => ({
                    etapa_id: etapaSiguiente.id,
                    detalleOrden_id: d.id,
                    usuario_id: usuarioId,
                    comentario: `Avance pedido → «${etapaSiguiente.nombre}»`,
                    estado: true,
                    create_by: usuarioId,
                })),
                skipDuplicates: true,
            });

            if (fechaOrden) {
                await tx.prod_pedido_produccion.updateMany({
                    where: {
                        id_detallePedido: { in: detalles.map((d) => d.id) },
                    },
                    data: {
                        fecha_orden_sap: new Date(fechaOrden),
                        comentario_sap: comentario,
                    },
                });
            }

            return `Pedido ${pedidoId} y ${detalles.length} detalles pasaron a «${etapaSiguiente.nombre}»`;
        });
    }

}
