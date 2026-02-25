import { LineaTiempoRepository } from "../../../domain/repositories/produccion/linea-tiempo.repository";
import { ResultadoProceso } from "../../../domain/use-case/produccion/linea-tiempo/interface";
import { LineaTiempoDataSource } from "../../../domain/datasources/lineaTeimpo.datasource";

export class LineaTiempoRepositoryImpl implements LineaTiempoRepository {

    constructor(private readonly datasource: LineaTiempoDataSource) { }

    async procesarPedidosEstado5(): Promise<ResultadoProceso> {
        return await this.datasource.procesarPedidosEstado5();
    }

    async avanzarEtapa(pedidoId: number, usuarioId: number, comentario?: string, fechaOrden?: string): Promise<string> {
        return await this.datasource.avanzarEtapa(pedidoId, usuarioId, comentario, fechaOrden);
    }
}
