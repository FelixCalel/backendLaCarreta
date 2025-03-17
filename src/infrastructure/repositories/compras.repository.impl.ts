import { ComprasDatasource } from "../../domain/datasources/compras.datasource";
import { CreateComprasDto } from "../../domain/dtos/compras/create-compras";
import { UpdateComprasDto } from "../../domain/dtos/compras/update.compras";
import { Compras } from "../../domain/entities/compras.entity";
import { ComprasRepository } from "../../domain/repositories/compras.repository";

export class ComprasRepositoryImpl implements ComprasRepository {
    constructor(private readonly datasource: ComprasDatasource) { }

    getAll(roleId: number): Promise<Compras[]> {
        return this.datasource.getAll(roleId);
    }

    async create(createComprasDto: CreateComprasDto): Promise<Compras> {
        return await this.datasource.create(createComprasDto);
    }

    updatedById(updateComprasDto: UpdateComprasDto): Promise<Compras> {
        return this.datasource.updatedById(updateComprasDto);
    }

    async getById(id: number): Promise<Compras | null> {  // Implementación del método faltante
        return await this.datasource.getById(id);
    }

    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }

    public async createConsolidation(estadoId: number, fecha?: string): Promise<Compras[]> {
        return this.datasource.createConsolidation(estadoId, fecha);
    }

    public async getConsolidatedByFecha(fecha: string): Promise<Compras[]> {
        return this.datasource.getConsolidatedByFecha(fecha);
    }

    async asignarProveedor(compraId: number, proveedorId: number, cantidad: number): Promise<void> {
        return this.datasource.asignarProveedor(compraId, proveedorId, cantidad);
    }

    async desasignarProveedor(compraId: number, proveedorId: number): Promise<void> {
        return this.datasource.desasignarProveedor(compraId, proveedorId);
    }

    updateFecha(updatePedidosDto: UpdateComprasDto): Promise<Compras> {
        return this.datasource.updateFecha(updatePedidosDto);
    }

}
