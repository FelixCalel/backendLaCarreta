export abstract class LineaTiempoDetalleDataSource {
  abstract avanzarEtapaDetalle(detalleOrdenId: number, usuarioId: number): Promise<string>;

  abstract avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string): Promise<{ procesados: number, errores: string[] }>;
}