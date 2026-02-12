export abstract class LineaTiempoDetalleRepository {

  abstract avanzarEtapaDetalle(detalleId: number, usuarioId: number): Promise<string>;

  abstract avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string): Promise<{ procesados: number, errores: string[] }>;

}
