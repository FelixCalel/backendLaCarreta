import { LineaTiempoRepository } from "../../../domain/repositories/produccion/linea-tiempo.repository";
import { ResultadoProceso } from "../../../domain/use-case/lineaTiempo/lineaTiempo.case";
import { ILineaTiempoDataSource } from "../../datasource/produccion/linea-tiempo.datasource.impl";

export class LineaTiempoRepositoryImpl implements LineaTiempoRepository {
    constructor(private readonly datasource: ILineaTiempoDataSource) { }

    async procesarPedidosEstado5(): Promise<ResultadoProceso> {
        return await this.datasource.procesarPedidosEstado5();
    }
}
