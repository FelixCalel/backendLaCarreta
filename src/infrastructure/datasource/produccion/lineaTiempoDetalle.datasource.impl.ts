import { prisma } from "../../../data/postgres";
import { LineaTiempoDetalleDataSource } from "../../../domain/datasources/lineaTiempoDetalle.datasource";


export class LineaTiempoDetalleDataSourceImpl implements LineaTiempoDetalleDataSource {
  async avanzarEtapaDetalle(detalleOrdenId: number, usuarioId: number): Promise<string> {
    const etapaActual = await prisma.proceso_etapa_detalle_Pedido.findFirst({
      where: { detalleorden_id: detalleOrdenId, estado: true },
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
          detalleorden_id: detalleOrdenId,
          usuario_id: usuarioId,
          comentario: `Avance automático a etapa ${etapaSiguiente.nombre}`,
          estado: true,
          create_by: usuarioId,
        },
      });
    });

    return `Detalle ${detalleOrdenId} avanzó a etapa ${etapaSiguiente.id}`;
  }

  async avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number): Promise<{ procesados: number; errores: string[] }> {
    let procesados = 0;
    const errores: string[] = [];

    for (const id of detalleOrdenIds) {
      try {
        await this.avanzarEtapaDetalle(id, usuarioId);
        procesados++;
      } catch (err) {
        errores.push(`Detalle ${id}: ${err instanceof Error ? err.message : err}`);
      }
    }

    return { procesados, errores };
  }
}