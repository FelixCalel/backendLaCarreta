import { CrearPermisoDto } from "../dtos/permisos/crear-permiso.dto";
import { ActualizarPermisoDto } from "../dtos/permisos/update-permiso.dto";
import { Permiso } from "../entities/permisos.entity";


export abstract class permisoRepository {

    abstract getAll(): Promise<Permiso[]>;
    abstract getId(id: number):  Promise<Permiso>;
    abstract crear(crearOpcionDto: CrearPermisoDto ): Promise<Permiso>;
    abstract update( dto: ActualizarPermisoDto) : Promise<Permiso>;
}