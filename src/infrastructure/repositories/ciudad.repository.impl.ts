import { CiudadDatasource } from "../../domain/datasources/ciudad.datasource";
import { CreateCiudadDto } from "../../domain/dtos/ciudad/create-ciudad";
import { UpdateCiudadDto } from "../../domain/dtos/ciudad/update.ciudad";
import { Ciudad } from "../../domain/entities/ciudad.entity";
import { CiudadRepository } from "../../domain/repositories/ciudad.repository";

export class CiudadRepositoryImpl implements CiudadRepository {
    constructor(private readonly datasource: CiudadDatasource) { }

    getAll(): Promise<Ciudad[]> {
        return this.datasource.getAll();
    }

    async create(createCiudadDto: CreateCiudadDto): Promise<Ciudad> {
        return await this.datasource.create(createCiudadDto);
    }

    updatedById(updateCiudadDto: UpdateCiudadDto): Promise<Ciudad> {
        return this.datasource.updatedById(updateCiudadDto);
    }

    async getById(id: number): Promise<Ciudad | null> {  // Implementación del método faltante
        return await this.datasource.getById(id);
    }

    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
}
