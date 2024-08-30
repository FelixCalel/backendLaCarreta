import { EmpresaDatasource } from "../../domain/datasources/empresa.datasource";
import { CreateEmpresaDto } from "../../domain/dtos/empresas/crear-empresa.dto";
import { UpdateEmpresaDto } from "../../domain/dtos/empresas/update-empresa.dto";
import { Empresa } from "../../domain/entities/empresa.entity";
import { EmpresaRepository } from "../../domain/repositories/empresa.repository";


export class EmpresaRepositoryImpl implements EmpresaRepository {
    constructor(private readonly datasource: EmpresaDatasource) { }

    getAll(): Promise<Empresa[]> {
        return this.datasource.getAll();
    }

    async create(createEmpresaDto: CreateEmpresaDto): Promise<Empresa> {
        return await this.datasource.create(createEmpresaDto);
    }

    updatedById(updateEmpresaDto: UpdateEmpresaDto): Promise<Empresa> {
        return this.datasource.updatedById(updateEmpresaDto);
    }
    async getById(id: number): Promise<Empresa | null> {  // Implementación del método faltante
        return await this.datasource.getById(id);
    }
    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
}