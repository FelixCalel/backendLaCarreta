import { UpdateDetalleOrdenDto } from "../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../entities/DetalleOrden.entity";

export abstract class DetalleOrdenRepository {

  abstract getAll(): Promise<DetalleOrden[]>;

  abstract create(createDetalleOrdenDto: CreateDetalleOrdenDto): Promise<DetalleOrden>;

  abstract delete(id: number): Promise<void>;

  // Nuevo método: Obtener detalles por pedidoId
  abstract getByPedidoId(pedidoId: number): Promise<DetalleOrden[]>;

  // Nuevo método: Actualizar un detalle de pedido
  abstract updateById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden>;

  // Nuevo método: Obtener los productos más comunes por usuarioId
  abstract getCommonProductsByUserId(usuarioId: number): Promise<any[]>;


}
