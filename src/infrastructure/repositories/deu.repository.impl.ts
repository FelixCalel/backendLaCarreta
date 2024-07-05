import { DeuDatasource } from "../../domain/datasources/deu.datasource";
import { FindOneDeuDto } from "../../domain/dtos/deu/buscar-deu.dto";
import { CreateDeuDto } from "../../domain/dtos/deu/crear-deu.dto";
import { UpdateDeuDto } from "../../domain/dtos/deu/update-deu.dto";
import { DeuEntity } from "../../domain/entities/deu.entity";
import { DeuRepository } from "../../domain/repositories/deu.repository";

export class DeuRepositoryImpl implements DeuRepository {
    constructor(private readonly datasource: DeuDatasource) {}

    getAllActives(): Promise<DeuEntity[]> {
        return this.datasource.getAllActives();
    }

    create(createDeuDto: CreateDeuDto): Promise<DeuEntity> {
        return this.datasource.create(createDeuDto);
    }

    findById(findDeuDto: FindOneDeuDto): Promise<DeuEntity> {
        return this.datasource.findById(findDeuDto);
    }

    getAll(): Promise<DeuEntity[]> {
        return this.datasource.getAll();
    }

    updatedById(updateDeuDto: UpdateDeuDto): Promise<DeuEntity> {
        return this.datasource.updatedById(updateDeuDto);
    }

    delete(id: number): Promise<void> {  // Añadir método delete
        return this.datasource.delete(id);
    }

    getAllInactives(): Promise<DeuEntity[]> { // Añadir método getAllInactives
        return this.datasource.getAllInactives();
    }
}
