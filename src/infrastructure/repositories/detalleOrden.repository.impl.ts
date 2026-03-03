import { DetalleOrdenDatasource } from "../../domain/datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../domain/entities/DetalleOrden.entity";
import { Pedido } from "../../domain/entities/pedido.entity";
import { DetalleOrdenRepository } from "../../domain/repositories/detalleOrden.repository";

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
export class DetalleOrdenRepositoryImpl implements DetalleOrdenRepository {
  constructor(private readonly datasource: DetalleOrdenDatasource) { }

  getAll(): Promise<DetalleOrden[]> {
    return this.datasource.getAll();
  }

  getAllByRoleId(roleId: number): Promise<ConsolidadoPorProducto[]> {
    return this.datasource.getAllByRoleId(roleId);
  }

  async create(
    createDetalleOrdenDto: CreateDetalleOrdenDto
  ): Promise<DetalleOrden> {
    return await this.datasource.create(createDetalleOrdenDto);
  }

  async delete(id: number, userId?: number): Promise<void> {
    await this.datasource.delete(id, userId);
  }

  async getByPedidoId(pedidoId: number): Promise<DetalleOrden[]> {
    return await this.datasource.getByPedidoId(pedidoId);
  }

  async updateById(
    updateDetalleOrdenDto: UpdateDetalleOrdenDto
  ): Promise<DetalleOrden> {
    return await this.datasource.updatedById(updateDetalleOrdenDto);
  }

  async getPedidoModeloByDeudorId(
    deudorId: number,
    pedidoId: number,
    tiendaId: number
  ): Promise<any[]> {
    return await this.datasource.getPedidoModeloByDeudorId(
      deudorId,
      pedidoId,
      tiendaId
    );
  }

  copyLastPedidoDetalles(params: {
    ciudadId: number;
    deudorId: number;
    tiendaId: number;
    usuarioId: number;
  }): Promise<{ pedido: Pedido; detalles: DetalleOrden[] }> {
    return this.datasource.copyLastPedidoDetalles(params);
  }
}
