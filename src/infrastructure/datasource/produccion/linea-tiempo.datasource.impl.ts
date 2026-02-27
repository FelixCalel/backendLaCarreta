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

        const etapaInicial = await prisma.etapa.findUnique({ where: { id: 1 } });
        if (!etapaInicial) {
            console.error("CRÍTICO: La Etapa 1 no existe en la BD. Abortando procesarPedidosEstado5.");
            return { procesados: 0, errores: ["Configuración faltante: La Etapa con ID 1 no existe."] };
        }

        const userIds = [1, ...new Set(pedidos.map(p => p.usuarioId).filter(id => id !== null))];
        const validUsers = await prisma.usuario.findMany({
            where: { id: { in: userIds as number[] } },
            select: { id: true }
        });
        const validUserIds = new Set(validUsers.map(u => u.id));

        let fallbackUserId = 1;
        if (!validUserIds.has(1)) {
            const adminFallback = await prisma.usuario.findFirst({ where: { estaActivo: true }, select: { id: true } });
            if (!adminFallback) {
                console.error("CRÍTICO: No hay usuarios en la BD. Abortando.");
                return { procesados: 0, errores: ["Configuración faltante: No hay usuarios aplicables."] };
            }
            fallbackUserId = adminFallback.id;
        }

        let procesados = 0;
        const errores: string[] = [];

        for (const pedido of pedidos) {
            try {
                const idUsuarioValido = validUserIds.has(pedido.usuarioId as number)
                    ? pedido.usuarioId as number
                    : fallbackUserId;

                await prisma.$transaction(async (tx) => {
                    await tx.proceso_etapa.create({
                        data: {
                            etapa_id: 1,
                            pedido_id: pedido.id,
                            usuario_id: idUsuarioValido,
                            comentario: "Cambio automático 5 → 6 (Auto-asignado)",
                            estado: true,
                            create_by: idUsuarioValido,
                        },
                    });

                    const detalles = pedido.detallesPedido;

                    await tx.proceso_etapa_detalle_Pedido.createMany({
                        data: detalles.map((d) => ({
                            etapa_id: 1,
                            detalleOrden_id: d.id,
                            usuario_id: idUsuarioValido,
                            comentario: `Producto ${d.productoId} ×${d.cantidad}`,
                            estado: true,
                            create_by: idUsuarioValido,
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
                                create_by: idUsuarioValido,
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
