import { DetalleOrdenDatasource } from "../../domain/datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../domain/entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../domain/repositories/detalleOrden.repository";



export class DetalleOrdenRepositoryImpl implements DetalleOrdenRepository {
    constructor(private readonly datasource: DetalleOrdenDatasource) { }

    getAll(): Promise<DetalleOrden[]> {
        return this.datasource.getAll();
    }

    async create(createDetalleOrdenDto: CreateDetalleOrdenDto): Promise<DetalleOrden> {
        return await this.datasource.create(createDetalleOrdenDto);
    }

    
    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
}
