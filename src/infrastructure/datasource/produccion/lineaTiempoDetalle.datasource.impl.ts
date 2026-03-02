import { prisma } from "../../../data/postgres";
import { LineaTiempoDetalleDataSource } from "../../../domain/datasources/lineaTiempoDetalle.datasource";


export class LineaTiempoDetalleDataSourceImpl implements LineaTiempoDetalleDataSource {
  async avanzarEtapaDetalle(detalleOrdenId: number, usuarioId: number, comentario?: string): Promise<string> {
    const etapaActual = await prisma.proceso_etapa_detalle_Pedido.findFirst({
      where: { detalleOrden_id: detalleOrdenId, estado: true },
      orderBy: { id: "desc" },
    });

    if (!etapaActual) throw new Error("No hay etapa activa para este detalle");

    const etapaSiguiente = await prisma.etapa_detalle_Pedido.findFirst({
      where: {
        anterior: etapaActual.etapa_id,
        estado: true,
      },
    });

    if (!etapaSiguiente) throw new Error("No hay siguiente etapa definida para este detalle");

    await prisma.$transaction(async (tx) => {
      await tx.proceso_etapa_detalle_Pedido.update({
        where: { id: etapaActual.id },
        data: {
          estado: false,
          update_by: usuarioId,
        },
      });

      await tx.proceso_etapa_detalle_Pedido.create({
        data: {
          etapa_id: etapaSiguiente.id,
          detalleOrden_id: detalleOrdenId,
          usuario_id: usuarioId,
          comentario: comentario || `Avance automático a etapa ${etapaSiguiente.nombre}`,
          estado: true,
          create_by: usuarioId,
        },
      });
    });

    return `Detalle ${detalleOrdenId} avanzó a etapa ${etapaSiguiente.id}`;
  }

  async avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string, avanzar: boolean = true): Promise<{ procesados: number; errores: string[] }> {
    let procesados = 0;
    const errores: string[] = [];

    if (avanzar !== false) {
      for (const id of detalleOrdenIds) {
        try {
          await this.avanzarEtapaDetalle(id, usuarioId, comentario);
          procesados++;
        } catch (err) {
          errores.push(`Detalle ${id}: ${err instanceof Error ? err.message : err}`);
        }
      }
    } else {
      procesados = detalleOrdenIds.length;
    }

    if (fechaOrden) {
      try {
        await prisma.prod_pedido_produccion.updateMany({
          where: {
            id_detallePedido: { in: detalleOrdenIds },
          },
          data: {
            fecha_orden_sap: new Date(fechaOrden),
            comentario_sap: comentario,
          },
        });
      } catch (error) {
        console.error("Error updating SAP fields for details:", error);
      }
    }

    return { procesados, errores };
  }
}