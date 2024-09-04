import { RutaDatasource } from "../../domain/datasources/ruta.datasource";
import { CreateRutaDto } from "../../domain/dtos/ruta/crear-ruta.dto";
import { UpdateRutaDto } from "../../domain/dtos/ruta/update-ruta.dto";
import { Ruta } from "../../domain/entities/ruta.entity";
import { RutaRepository } from "../../domain/repositories/ruta.repository";

export class RutaRepositoryImpl implements RutaRepository {
    constructor(private readonly datasource: RutaDatasource) { }

    getAll(): Promise<Ruta[]> {
        return this.datasource.getAll();
    }

    async create(createRutaDto: CreateRutaDto): Promise<Ruta> {
        return await this.datasource.create(createRutaDto);
    }

    updatedById(updateRutaDto: UpdateRutaDto): Promise<Ruta> {
        return this.datasource.updatedById(updateRutaDto);
    }
    
    async getById(id: number): Promise<Ruta | null> {
        return await this.datasource.getById(id);
    }
    
    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
}
