import { UpdateDetalleOrdenDto } from "../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../entities/DetalleOrden.entity";
import { Pedido } from "../entities/pedido.entity";

export type ConsolidadoPorProducto = {
  productoId: number;
  nombreProducto: string;
  codigo: string;
  deudorId: number;
  nombreDeudor: string;
  nombreCorrelativo: string;
  fechaOrden: Date | null;
  cantidadTotal: number;
  items: DetalleOrden[];
  proveedorId: number[];
  proveedoresAsignados: {
    proveedorId: number;
    nombre: string;
    cantidad: number;
    fecha_ingreso: Date | null;
  }[];
};
export abstract class DetalleOrdenDatasource {
  abstract create(
    createDetalleOrdenDto: CreateDetalleOrdenDto
  ): Promise<DetalleOrden>;

  abstract getAll(): Promise<DetalleOrden[]>;

  abstract getAllByRoleId(roleId: number): Promise<ConsolidadoPorProducto[]>;

  abstract getByPedidoId(pedidoId: number): Promise<DetalleOrden[]>;

  abstract updatedById(
    updateDetalleOrdenDto: UpdateDetalleOrdenDto
  ): Promise<DetalleOrden>;

  abstract delete(id: number, userId?: number): Promise<void>;

  abstract getPedidoModeloByDeudorId(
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
