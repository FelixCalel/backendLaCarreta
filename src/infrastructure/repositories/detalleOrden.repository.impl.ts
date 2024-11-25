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

    // Actualizar el método delete para que solo use el id
    async delete(id: number): Promise<void> {
        await this.datasource.delete(id); // Cambiado para usar solo el id
    }

    // Implementación faltante: Obtener detalles por pedidoId
    async getByPedidoId(pedidoId: number): Promise<DetalleOrden[]> {
        return await this.datasource.getByPedidoId(pedidoId);  // Llamar al método del datasource
    }

    // Implementación faltante: Actualizar un detalle de pedido
    async updateById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden> {
        return await this.datasource.updatedById(updateDetalleOrdenDto);  // Llamar al método del datasource
    }

    // Implementación: Obtener productos más comunes por usuarioId y crear detalles de pedido asociados a pedidoId
    async getCommonProductsByDeudorId(deudorId: number, pedidoId: number, tiendaId: number): Promise<any[]> {
        return await this.datasource.getCommonProductsByDeudorId(deudorId, pedidoId, tiendaId); // Llamar al método del datasource con ambos parámetros
    }
}
