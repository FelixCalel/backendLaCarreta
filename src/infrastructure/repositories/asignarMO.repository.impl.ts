import { CrearAsignacionMODto } from "../../domain/dtos/AsignarModuloOpciones/crear-asignacionMO.dto";
import { ActualizarAsignarMODto } from "../../domain/dtos/AsignarModuloOpciones/update-asignacionMO.dto";
import { AsignarOpcionModulo } from "../../domain/entities/asignar_opcion_modulo.entity";
import { AsignarMODataSourceImpl } from "../datasource/asignarMO.datasource.impl";





export class AsignarMORepositoryImpl implements AsignarMORepositoryImpl {


    constructor(
        private readonly datasoruce: AsignarMODataSourceImpl
    ){}

    getAll(): Promise<AsignarOpcionModulo[]> {
        return  this.datasoruce.listar();
    }

   async  getId(id: number): Promise<AsignarOpcionModulo>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearAsignacionMO: CrearAsignacionMODto): Promise<AsignarOpcionModulo>{
        return await this.datasoruce.crear(crearAsignacionMO);

    }

    async update(dto: ActualizarAsignarMODto): Promise<AsignarOpcionModulo>{
        return await this.datasoruce.update(dto);

    }
}