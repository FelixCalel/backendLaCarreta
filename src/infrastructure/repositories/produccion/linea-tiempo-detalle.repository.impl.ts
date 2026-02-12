import { LineaTiempoDetalleRepository } from "../../../domain/repositories/produccion/linea-tiempo-detalle.repository";
import { LineaTiempoDetalleDataSource } from "../../../domain/datasources/lineaTiempoDetalle.datasource";


export class LineaTiempoDetalleRepositoryImpl implements LineaTiempoDetalleRepository {
  constructor(private readonly datasource: LineaTiempoDetalleDataSource) { }

  avanzarEtapaDetalle(detalleOrdenId: number, usuarioId: number): Promise<string> {
    return this.datasource.avanzarEtapaDetalle(detalleOrdenId, usuarioId);
  }

  avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string): Promise<{ procesados: number; errores: string[] }> {
    return this.datasource.avanzarEtapaDetalles(detalleOrdenIds, usuarioId, comentario, fechaOrden);
  }
}
