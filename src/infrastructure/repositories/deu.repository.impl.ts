import { DeuDatasource } from "../../domain/datasources/deu.datasource";
import { FindOneDeuDto } from "../../domain/dtos/deu/buscar-deu.dto";
import { CreateDeuDto } from "../../domain/dtos/deu/crear-deu.dto";
import { UpdateDeuDto } from "../../domain/dtos/deu/update-deu.dto";
import { Deudor } from "../../domain/entities/deu.entity";
import { DeuRepository } from "../../domain/repositories/deu.repository";

export class DeuRepositoryImpl implements DeuRepository {
    constructor(private readonly datasource: DeuDatasource) { }

    getAllActives(): Promise<Deudor[]> {
        return this.datasource.getAllActives();
    }

    create(createDeuDto: CreateDeuDto): Promise<Deudor> {
        return this.datasource.create(createDeuDto);
    }

    findById(findDeuDto: FindOneDeuDto): Promise<Deudor> {
        return this.datasource.findById(findDeuDto);
    }

    getAll(): Promise<Deudor[]> {
        return this.datasource.getAll();
    }

    updatedById(updateDeuDto: UpdateDeuDto): Promise<Deudor> {
        return this.datasource.updatedById(updateDeuDto);
    }

    delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }

    getAllInactives(): Promise<Deudor[]> {
        return this.datasource.getAllInactives();
    }

    findByCorrelativoOrNombre(correlativo?: string, nombre?: string): Promise<Deudor[]> {
        return this.datasource.findByCorrelativoOrNombre(correlativo, nombre);
    }

    getPaginated(page: number, limit: number): Promise<{ data: Deudor[], total: number }> {
        return this.datasource.getPaginated(page, limit);
    }
}
