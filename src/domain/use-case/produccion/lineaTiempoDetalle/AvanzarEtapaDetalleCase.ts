import { IAvanzarEtapaDetalleUseCase } from "./interface";
import { LineaTiempoDetalleRepository } from "../../../repositories/produccion/linea-tiempo-detalle.repository";

export class AvanzarEtapaDetalleCase implements IAvanzarEtapaDetalleUseCase {
  constructor(private readonly repo: LineaTiempoDetalleRepository) { }

  async execute(detalleId: number, usuarioId: number, comentario?: string): Promise<string> {
    return this.repo.avanzarEtapaDetalle(detalleId, usuarioId, comentario);
  }
}