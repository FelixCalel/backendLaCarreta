import { PedidoProduccion } from "../../../domain/entities/produccion/pedidoP.entities";
import { PedidoAgrupado } from "../../../infrastructure/datasource/produccion/pedidoProd.datasource.impl";

export interface PedidoPRespository {
  getAll(): Promise<PedidoProduccion[]>;
  getById(pedidoId: number): Promise<PedidoProduccion | null>;
  update(id: number, data: Partial<PedidoProduccion>): Promise<PedidoProduccion>;
  updateMany(ids: number[], data: Partial<PedidoProduccion>): Promise<void>;
  getAllGroupedByPedido(etapaId?: number, completed?: boolean, user?: any): Promise<PedidoAgrupado[]>;
  getDetallesPorPedido(pedidoId: number): Promise<any[]>;
  getDetallesProduccionPorPedido(pedidoId: number): Promise<any[]>;
  findRechazoByPedidoId(pedidoId: number): Promise<any | null>;
  getUnassignedOrders(): Promise<PedidoAgrupado[]>;
}
