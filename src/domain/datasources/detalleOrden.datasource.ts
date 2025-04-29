import { UpdateDetalleOrdenDto } from "../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../entities/DetalleOrden.entity";

export abstract class DetalleOrdenDatasource {
  abstract create(createDetalleOrdenDto: CreateDetalleOrdenDto): Promise<DetalleOrden>;

  abstract getAll(): Promise<DetalleOrden[]>;

  abstract getByPedidoId(pedidoId: number): Promise<DetalleOrden[]>;

  abstract updatedById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden>;

  abstract delete(id: number): Promise<void>;

  abstract getCommonProductsByDeudorId(deudorId: number, pedidoId: number, tiendaId: number): Promise<any[]>;

  abstract copyLastPedidoDetalles(
    pedidoId: number,
    deudorId: number,
    tiendaId: number
  ): Promise<DetalleOrden[]>;

}
