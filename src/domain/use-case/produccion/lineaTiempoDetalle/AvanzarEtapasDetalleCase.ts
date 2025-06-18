import { LineaTiempoDetalleRepository } from "../../../repositories/produccion/linea-tiempo-detalle.repository";
import { IAvanzarEtapasDetalleUseCase } from "./interface";

export class AvanzarEtapasDetalleCase implements IAvanzarEtapasDetalleUseCase {
  constructor(private readonly repo: LineaTiempoDetalleRepository) {}

  execute(detalleIds: number[], usuarioId: number): Promise<{ procesados: number; errores: string[] }> {
    return this.repo.avanzarEtapaDetalles(detalleIds, usuarioId);
  }
}
