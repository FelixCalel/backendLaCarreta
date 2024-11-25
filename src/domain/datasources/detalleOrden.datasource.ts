import { UpdateDetalleOrdenDto } from "../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../entities/DetalleOrden.entity";

export abstract class DetalleOrdenDatasource {
  // Método para crear un nuevo detalle de pedido
  abstract create(createDetalleOrdenDto: CreateDetalleOrdenDto): Promise<DetalleOrden>;

  // Método para obtener todos los detalles de pedido
  abstract getAll(): Promise<DetalleOrden[]>;

  // Método para obtener detalles de pedido por pedidoId
  abstract getByPedidoId(pedidoId: number): Promise<DetalleOrden[]>;

  // Método para actualizar un detalle de pedido basado en su ID
  abstract updatedById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden>;

  // Método para eliminar un detalle de pedido por id
  abstract delete(id: number): Promise<void>; // Cambiado para aceptar solo id

  // Método para obtener productos más comunes por usuarioId
  abstract getCommonProductsByDeudorId(deudorId: number, pedidoId: number, tiendaId: number): Promise<any[]>;
}
