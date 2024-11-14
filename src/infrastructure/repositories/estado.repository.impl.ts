import { EstadoDatasource } from "../../domain/datasources/estado.datasource";
import { UpdateEstadoDto } from "../../domain/dtos/estado/actualizar.estado.dto";
import { CreateEstadoDto } from "../../domain/dtos/estado/crear.estado.dto";
import { Estado } from "../../domain/entities/estado.entity";
import { EstadoRepository } from "../../domain/repositories/estado.repository";

export class EstadoRepositoryImpl implements EstadoRepository {
    constructor(private readonly datasource: EstadoDatasource) { }

    getAll(): Promise<Estado[]> {
        return this.datasource.getAll();
    }

    async create(createEstadoDto: CreateEstadoDto): Promise<Estado> {
        return await this.datasource.create(createEstadoDto);
    }

    updatedById(updateEstadoDto: UpdateEstadoDto): Promise<Estado> {
        return this.datasource.updatedById(updateEstadoDto);
    }

    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
}