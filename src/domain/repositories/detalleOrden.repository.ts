// src/domain/repositories/detalleOrden.repository.ts
import { UpdateDetalleOrdenDto } from "../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../entities/DetalleOrden.entity";

export abstract class DetalleOrdenRepository {

  abstract getAll(): Promise<DetalleOrden[]>;

  abstract create(dto: CreateDetalleOrdenDto): Promise<DetalleOrden>;

  abstract delete(id: number): Promise<void>;

  abstract getByPedidoId(pedidoId: number): Promise<DetalleOrden[]>;

  abstract updateById(dto: UpdateDetalleOrdenDto): Promise<DetalleOrden>;

  abstract getCommonProductsByDeudorId(
    deudorId: number,
    pedidoId: number,
    tiendaId: number
  ): Promise<any[]>;

  /* ──────────────────────────────────────────────────────────────
   *  NUEVO  ➜ copiar los detalles del último pedido
   * ──────────────────────────────────────────────────────────────*/
  abstract copyLastPedidoDetalles(params: {
    pedidoId: number;  // ID del pedido NUEVO
    deudorId: number;
    tiendaId: number;
  }): Promise<DetalleOrden[]>;
}
