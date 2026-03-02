export interface IAvanzarEtapaDetalleUseCase {
  execute(detalleId: number, usuarioId: number, comentario?: string): Promise<string>;
}

export interface IAvanzarEtapasDetalleUseCase {
  execute(detalleIds: number[], usuarioId: number, comentario?: string, fechaOrden?: string, avanzar?: boolean): Promise<{ procesados: number, errores: string[] }>;
}