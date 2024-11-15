
import { CrearModuloDto } from "../../domain/dtos/modulos/crear-modulo.dto";
import { ActualizarModuloDto } from "../../domain/dtos/modulos/update-modulo.dto";
import { Modulo } from "../../domain/entities/modulos.entity";
import { moduloRepository } from "../../domain/repositories/modulo.repository";
import { ModuloDataSourceImpl } from "../datasource/modulo.datasource.impl";



export class ModuloRepositoryImpl implements moduloRepository {


    constructor(
        private readonly datasoruce: ModuloDataSourceImpl
    ){}

    getAll(): Promise<Modulo[]> {
        return  this.datasoruce.listar();
    }

   async  getId(id: number): Promise<Modulo>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearModuloDto: CrearModuloDto): Promise<Modulo>{
        return await this.datasoruce.crear(crearModuloDto);

    }

    async update(dto: ActualizarModuloDto): Promise<Modulo>{
        return await this.datasoruce.update(dto);

    }

    async eliminar(id: number): Promise<void>{
        return await this.datasoruce.eliminar(id);
    }
}