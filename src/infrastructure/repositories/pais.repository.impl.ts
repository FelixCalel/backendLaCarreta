import { PaisDatasource } from "../../domain/datasources/pais.datasource";
import { CreatePaisDto } from "../../domain/dtos/pais/create-pais";
import { UpdatePaisDto } from "../../domain/dtos/pais/update.pais";
import { Pais } from "../../domain/entities/pais.entity";
import { PaisRepository } from "../../domain/repositories/pais.repository";

export class PaisRepositoryImpl implements PaisRepository {
    constructor(private readonly datasource: PaisDatasource) { }

    getAll(): Promise<Pais[]> {
        return this.datasource.getAll();
    }

    async create(createPaisDto: CreatePaisDto): Promise<Pais> {
        return await this.datasource.create(createPaisDto);
    }

    updatedById(updatePaisDto: UpdatePaisDto): Promise<Pais> {
        return this.datasource.updatedById(updatePaisDto);
    }

    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
}