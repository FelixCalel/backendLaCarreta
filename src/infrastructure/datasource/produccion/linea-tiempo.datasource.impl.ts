import { prisma } from "../../../data/postgres";
import { CustomError } from "../../../domain/errors/custom.error";
import { LineaTiempoDataSource } from "../../../domain/datasources/lineaTeimpo.datasource";



export class LineaTiempoDataSourceImpl implements LineaTiempoDataSource {
    async procesarPedidosEstado5(): Promise<{ procesados: number; errores: string[] }> {
        const pedidos = await prisma.pedido.findMany({
            where: { estadoId: 5 },
            include: { detallesPedido: true },
        });

        if (!pedidos.length) {
            throw CustomError.badRequest("No hay pedidos con estado 5 pendientes");
        }

        let procesados = 0;
        const errores: string[] = [];

        for (const pedido of pedidos) {
            try {
                await prisma.$transaction(async (tx) => {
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
                            detalleorden_id: d.id,
                            usuario_id: pedido.usuarioId ?? 1,
                            comentario: `Producto ${d.productoId} ×${d.cantidad}`,
                            estado: true,
                            create_by: pedido.usuarioId ?? 1,
                        })),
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

    async avanzarEtapa(pedidoId: number, usuarioId: number): Promise<string> {
        const etapaActual = await prisma.proceso_etapa.findFirst({
            where: { pedido_id: pedidoId, estado: true },
            orderBy: { id: "desc" },
        });

        if (!etapaActual) throw new Error("No hay etapa activa para este pedido");

        const siguienteEtapa = await prisma.etapa.findFirst({
            where: { orden: etapaActual.etapa_id + 1 },
        });

        if (!siguienteEtapa) throw new Error("No hay una siguiente etapa definida");

        await prisma.$transaction(async (tx) => {
            await tx.proceso_etapa.updateMany({
                where: { pedido_id: pedidoId, estado: true },
                data: { estado: false, update_by: usuarioId },
            });

            await tx.proceso_etapa.create({
                data: {
                    etapa_id: siguienteEtapa.id,
                    pedido_id: pedidoId,
                    usuario_id: usuarioId,
                    comentario: `Cambio de etapa automática a ${siguienteEtapa.id}`,
                    estado: true,
                    create_by: usuarioId,
                },
            });
        });

        return `Pedido ${pedidoId} pasó a etapa ${siguienteEtapa.id}`;
    }
}
