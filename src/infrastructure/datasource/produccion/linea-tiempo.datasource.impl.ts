import { prisma } from "../../../data/postgres";
import { CustomError } from "../../../domain/errors/custom.error";

export interface ILineaTiempoDataSource {
    procesarPedidosEstado5(): Promise<{ procesados: number; errores: string[] }>;
}

export class LineaTiempoDataSourceImpl implements ILineaTiempoDataSource {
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
                    const cab = await tx.proceso_etapa.create({
                        data: {
                            etapa_id: 1,
                            pedido_id: pedido.id,
                            usuario_id: pedido.usuarioId ?? 1,
                            comentario: "Cambio automático 5 → 6",
                            estado: true,
                            create_by: pedido.usuarioId ?? 1,
                        },
                    });

                    if (pedido.detallesPedido.length) {
                        await tx.proceso_etapa_detalle_Pedido.createMany({
                            data: pedido.detallesPedido.map((d) => ({
                                etapa_id: 1,
                                pedido_id: pedido.id,
                                usuario_id: pedido.usuarioId ?? 1,
                                comentario: `Producto ${d.productoId} ×${d.cantidad}`,
                                estado: true,
                                create_by: pedido.usuarioId ?? 1,
                            })),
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
                errores.push(
                    `Pedido ${pedido.id}: ${err instanceof Error ? err.message : err}`
                );
            }
        }

        return { procesados, errores };
    }
}
