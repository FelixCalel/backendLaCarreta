
import { empresaDataSource } from "../../domain/datasources/empresa.datasource";
import { CrearEmpresaDto } from "../../domain/dtos/empresas/crear-empresa.dto";
import { ActualizarEmpresaDto } from "../../domain/dtos/empresas/update-empresa.dto";
import { Empresa } from "../../domain/entities/empresas.entity";
import { empresaRepository } from "../../domain/repositories/empresa.repository";





export class EmpresaRepositoryImpl implements empresaRepository {


    constructor(
        private readonly datasoruce: empresaDataSource
    ){}

    getAll(): Promise<Empresa[]> {
        return  this.datasoruce.getAll();
    }

   async  getId(id: number): Promise<Empresa>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearEmpresaDto: CrearEmpresaDto): Promise<Empresa>{
        return await this.datasoruce.crear(crearEmpresaDto);

    }

    async update(dto: ActualizarEmpresaDto): Promise<Empresa>{
        return await this.datasoruce.update(dto);

    }
}