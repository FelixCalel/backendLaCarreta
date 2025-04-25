import { AsignarAMRepository } from "../../domain/repositories/asignarAM.repository";
import { CreateAsignarAMDto } from "../../domain/dtos/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../domain/dtos/asignarAreaMesa/update-AM.dto";
import { AsignarAreaMesa } from "../../domain/entities/asignarAreaMesa.entities";
import { AsignarAMDatasourceImpl } from "../datasource/asignarAM.datasource.impl";

export class AsignarAMRepositoryImpl implements AsignarAMRepository {
    constructor(private readonly datasource: AsignarAMDatasourceImpl) {}

    async create(asignarAM: CreateAsignarAMDto): Promise<AsignarAreaMesa> {
        return this.datasource.create(asignarAM);
    }

    async update(id: number, asignarAM: UpdateAsignarAMDto): Promise<AsignarAreaMesa> {
        return this.datasource.update(id, asignarAM);
    }

    async getById(id: number): Promise<AsignarAreaMesa | null> {
        const asignarAM = await this.datasource.getById(id);
        if (!asignarAM) {
            throw new Error(`Asignar Area Mesa with id ${id} not found`);
        }
        return asignarAM;
    }

    async getAll(): Promise<AsignarAreaMesa[]> {
        return this.datasource.getAll();
    }
}