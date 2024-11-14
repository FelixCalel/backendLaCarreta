import { TipoEstadoDatasource } from "../../domain/datasources/tipoEstado.datasource";
import { CreateTipoEstadoDto } from "../../domain/dtos/tipoEstado/crear-tipoEstado.dto";
import { UpdateTipoEstadoDto } from "../../domain/dtos/tipoEstado/update-tipoEstado.dto";
import { TipoEstado } from "../../domain/entities/TipoEstado.entity";
import { TipoEstadoRepository } from "../../domain/repositories/tipoEstado.repository";

export class TipoEstadoRepositoryImpl implements TipoEstadoRepository {
    constructor(private readonly datasource: TipoEstadoDatasource) { }

    getAll(): Promise<TipoEstado[]> {
        return this.datasource.getAll();
    }

    async create(createTipoEstadoDto: CreateTipoEstadoDto): Promise<TipoEstado> {
        return await this.datasource.create(createTipoEstadoDto);
    }

    updatedById(updateTipoEstadoDto: UpdateTipoEstadoDto): Promise<TipoEstado> {
        return this.datasource.updatedById(updateTipoEstadoDto);
    }
    
    async getById(id: number): Promise<TipoEstado | null> {
        return await this.datasource.getById(id);
    }
    
    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
}
