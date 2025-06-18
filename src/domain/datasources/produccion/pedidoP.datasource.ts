import { PedidoProduccion } from "../../entities/produccion/pedidoP.entities";

export abstract class PedidoPDataSource {
    abstract getAll(): Promise<PedidoProduccion[]>;
    abstract getById(pedidoId: number): Promise<PedidoProduccion | null>;
    abstract update(id: number, data: Partial<PedidoProduccion>): Promise<PedidoProduccion>;
}