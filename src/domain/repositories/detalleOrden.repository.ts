// src/domain/repositories/detalleOrden.repository.ts
import { ConsolidadoPorProducto } from "../datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../entities/DetalleOrden.entity";
import { Pedido } from "../entities/pedido.entity";

export abstract class DetalleOrdenRepository {

  abstract getAll(): Promise<DetalleOrden[]>;

  abstract getAllByRoleId(roleId: number): Promise<ConsolidadoPorProducto[]>;

  abstract create(dto: CreateDetalleOrdenDto): Promise<DetalleOrden>;

  abstract delete(id: number): Promise<void>;

  abstract getByPedidoId(pedidoId: number): Promise<DetalleOrden[]>;

  abstract updateById(dto: UpdateDetalleOrdenDto): Promise<DetalleOrden>;

  abstract getCommonProductsByDeudorId(
    deudorId: number,
    pedidoId: number,
    tiendaId: number
  ): Promise<any[]>;

  abstract copyLastPedidoDetalles(params: {
    ciudadId: number;
    deudorId: number;
    tiendaId: number;
    usuarioId: number;
  }): Promise<{ pedido: Pedido; detalles: DetalleOrden[] }>;
}
