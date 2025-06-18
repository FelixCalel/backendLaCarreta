import { PedidoProduccion } from "../../../entities/produccion/pedidoP.entities";

export interface GetAllPedidoProduccion{
    execute(): Promise<PedidoProduccion[]>;
}

export interface GetPedidoProduccionById {
    execute(pedidoId: number): Promise<PedidoProduccion | null>;
}

export interface UpdatePedidoProduccion {
    execute(id: number, data: Partial<PedidoProduccion>): Promise<PedidoProduccion>;
}

export interface GetDetallesYProduccionUseCase {
  execute(pedidoId: number): Promise<any[]>;
}