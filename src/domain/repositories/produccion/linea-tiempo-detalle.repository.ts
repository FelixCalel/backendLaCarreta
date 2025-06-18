export abstract class LineaTiempoDetalleRepository {

  abstract avanzarEtapaDetalle(detalleId: number, usuarioId: number): Promise<string>;

  abstract avanzarEtapaDetalles(detalleOrdenIds: number[], usuarioId: number): Promise<{ procesados: number, errores: string[] }>;

}
