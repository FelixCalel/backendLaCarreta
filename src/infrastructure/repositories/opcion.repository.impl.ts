import { CrearOpcionDto } from "../../domain/dtos/opciones/crear-opcion.dto";
import { ActualizarOpcionDto } from "../../domain/dtos/opciones/update-opcion.dto";
import { Opcion } from "../../domain/entities/opciones.entity";
import { OpcionDataSourceImpl } from "../datasource/opcion.datasource.impl";



export class OpcionRepositoryImpl implements OpcionRepositoryImpl {


    constructor(
        private readonly datasoruce: OpcionDataSourceImpl
    ){}

    getAll(): Promise<Opcion[]> {
        return  this.datasoruce.listar();
    }

   async  getId(id: number): Promise<Opcion>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearModuloDto: CrearOpcionDto): Promise<Opcion>{
        return await this.datasoruce.crear(crearModuloDto);

    }

    async update(dto: ActualizarOpcionDto): Promise<Opcion>{
        return await this.datasoruce.update(dto);

    }
    async eliminar(id: number): Promise<void>{
        return await this.datasoruce.eliminar(id);
    }
}