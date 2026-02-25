import { LineaTiempoRepository } from "../../../repositories/produccion/linea-tiempo.repository";

export class AvanzarEtapaUseCase {
  constructor(private readonly repository: LineaTiempoRepository) { }
  execute(pedidoId: number, usuarioId: number, comentario?: string, fechaOrden?: string): Promise<string> {
    return this.repository.avanzarEtapa(pedidoId, usuarioId, comentario, fechaOrden);
  }
}
