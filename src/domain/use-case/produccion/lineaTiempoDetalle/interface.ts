export interface IAvanzarEtapaDetalleUseCase {
  execute(detalleId: number, usuarioId: number): Promise<string>;
}

export interface IAvanzarEtapasDetalleUseCase {
  execute(detalleIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string): Promise<{ procesados: number, errores: string[] }>;
}