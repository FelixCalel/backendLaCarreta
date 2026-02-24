import { PedidoAgrupado } from "../../../datasources/produccion/pedidoP.datasource";
import { PedidoPRespository } from "../../../repositories/produccion/pedidoP.repository";

export class GetAllPedidosAgrupadosCase {
    constructor(private readonly repo: PedidoPRespository) { }

    async execute(etapaId?: number, completed?: boolean, user?: any): Promise<PedidoAgrupado[]> {
        return this.repo.getAllGroupedByPedido(etapaId, completed, user);
    }
}
