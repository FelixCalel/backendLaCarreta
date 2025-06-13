import { PedidoProduccion } from "../../../domain/entities/produccion/pedidoP.entities";

export interface PedidoPRespository {
  getAll(): Promise<PedidoProduccion[]>;
  getById(pedidoId: number): Promise<PedidoProduccion | null>;
  update(id: number, data: Partial<PedidoProduccion>): Promise<PedidoProduccion>;
  
  getDetallesPorPedido(pedidoId: number): Promise<any[]>; // Obtener los detalles del pedido
  getDetallesProduccionPorPedido(pedidoId: number): Promise<any[]>; // Obtener los detalles de producción relacionados al pedido
}
