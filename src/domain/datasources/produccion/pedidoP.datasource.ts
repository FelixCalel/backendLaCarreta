import { PedidoProduccion } from "../../entities/produccion/pedidoP.entities";
export interface PedidoAgrupado {
    pedidoId: number;
    tienda: string;
    pais: string;
    deudorCodigo: string;
    deudorNombre: string;
    items: PedidoProduccion[];
}

export abstract class PedidoPDataSource {
    abstract getAll(): Promise<PedidoProduccion[]>;
    abstract getAllGroupedByPedido(etapaId?: number, completed?: boolean, user?: any): Promise<PedidoAgrupado[]>;
    abstract getById(pedidoId: number): Promise<PedidoProduccion | null>;
    abstract update(
        id: number,
        data: Partial<PedidoProduccion>
    ): Promise<PedidoProduccion>;
    abstract findRechazoByPedidoId(pedidoId: number): Promise<any | null>;
    abstract updateMany(ids: number[], data: Partial<PedidoProduccion>): Promise<void>;
}
