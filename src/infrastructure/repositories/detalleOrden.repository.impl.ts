import { DetalleOrdenDatasource } from "../../domain/datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../domain/entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../domain/repositories/detalleOrden.repository";

export class DetalleOrdenRepositoryImpl implements DetalleOrdenRepository {
    constructor(private readonly datasource: DetalleOrdenDatasource) { }

    // Obtener todos los detalles de pedido
    getAll(): Promise<DetalleOrden[]> {
        return this.datasource.getAll();
    }

    // Crear un nuevo detalle de pedido
    async create(createDetalleOrdenDto: CreateDetalleOrdenDto): Promise<DetalleOrden> {
        return await this.datasource.create(createDetalleOrdenDto);
    }

    // Eliminar un detalle de pedido por ID
    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }

    // Implementación faltante: Obtener detalles por pedidoId
    async getByPedidoId(pedidoId: number): Promise<DetalleOrden[]> {
        return await this.datasource.getByPedidoId(pedidoId);  // Llamar al método del datasource
    }

    // Implementación faltante: Actualizar un detalle de pedido
    async updateById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden> {
        return await this.datasource.updatedById(updateDetalleOrdenDto);  // Llamar al método del datasource
    }

    // Implementación: Obtener productos más comunes por usuarioId
// Implementación: Obtener productos más comunes por usuarioId y crear detalles de pedido asociados a pedidoId
async getCommonProductsByUserId(usuarioId: number, pedidoId: number): Promise<any[]> {
    return await this.datasource.getCommonProductsByUserId(usuarioId, pedidoId); // Llamar al método del datasource con ambos parámetros
}


}
