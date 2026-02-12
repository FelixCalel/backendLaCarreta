// src/domain/repositories/lineaTiempo.repository.ts

import { ResultadoProceso } from "../../use-case/produccion/linea-tiempo/interface";

export abstract class LineaTiempoRepository {
    abstract procesarPedidosEstado5(): Promise<ResultadoProceso>;
    abstract avanzarEtapa(pedidoId: number, usuarioId: number, comentario?: string, fechaOrden?: string): Promise<string>;
}
