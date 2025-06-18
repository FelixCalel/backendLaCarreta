export interface IAvanzarEtapaDetalleUseCase {
  execute(detalleId: number, usuarioId: number): Promise<string>;
}

export interface IAvanzarEtapasDetalleUseCase {
  execute(detalleIds: number[], usuarioId: number): Promise<{ procesados: number, errores: string[] }>;
}