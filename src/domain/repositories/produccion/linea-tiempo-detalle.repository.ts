export abstract class LineaTiempoDetalleRepository {

  abstract avanzarEtapaDetalle(detalleId: number, usuarioId: number, comentario?: string): Promise<string>;

  abstract avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string, avanzar?: boolean): Promise<{ procesados: number, errores: string[] }>;

}
