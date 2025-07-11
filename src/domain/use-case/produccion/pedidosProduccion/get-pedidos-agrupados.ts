// src/domain/use-case/produccion/pedidosProduccion/get-pedidos-agrupados.ts
import { PedidoAgrupado } from "../../../datasources/produccion/pedidoP.datasource";
import { PedidoPRespository } from "../../../repositories/produccion/pedidoP.repository";

export class GetAllPedidosAgrupadosCase {
    constructor(private readonly repo: PedidoPRespository) { }

    async execute(): Promise<PedidoAgrupado[]> {
        return this.repo.getAllGroupedByPedido();
    }
}
