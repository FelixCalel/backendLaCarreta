import { LineaTiempoDetalleRepository } from "../../../domain/repositories/produccion/linea-tiempo-detalle.repository";
import { LineaTiempoDetalleDataSource } from "../../../domain/datasources/lineaTiempoDetalle.datasource";


export class LineaTiempoDetalleRepositoryImpl implements LineaTiempoDetalleRepository {
  constructor(private readonly datasource: LineaTiempoDetalleDataSource) { }

  avanzarEtapaDetalle(detalleOrdenId: number, usuarioId: number, comentario?: string): Promise<string> {
    return this.datasource.avanzarEtapaDetalle(detalleOrdenId, usuarioId, comentario);
  }

  avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string, avanzar?: boolean): Promise<{ procesados: number; errores: string[] }> {
    return this.datasource.avanzarEtapaDetalles(detalleOrdenIds, usuarioId, comentario, fechaOrden, avanzar);
  }
}
