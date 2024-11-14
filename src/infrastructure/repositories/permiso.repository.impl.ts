import { CrearPermisoDto } from "../../domain/dtos/permisos/crear-permiso.dto";
import { ActualizarPermisoDto } from "../../domain/dtos/permisos/update-permiso.dto";
import { Permiso } from "../../domain/entities/permisos.entity";
import { PermisoDataSourceImpl } from "../datasource/permiso.datasource.impl";


export class PermisoRepositoryImpl implements PermisoRepositoryImpl {


    constructor(
        private readonly datasoruce: PermisoDataSourceImpl
    ){}

    getAll(): Promise<Permiso[]> {
        return  this.datasoruce.listar();
    }

   async  getId(id: number): Promise<Permiso>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearPermisoDto: CrearPermisoDto): Promise<Permiso>{
        return await this.datasoruce.crear(crearPermisoDto);

    }

    async update(dto: ActualizarPermisoDto): Promise<Permiso>{
        return await this.datasoruce.update(dto);

    }
}