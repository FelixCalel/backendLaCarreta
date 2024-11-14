import { CrearAsignacionRMOPDto } from "../dtos/AsignarRoleModuloOpcionesPermisos/crear-asignacionRMOP.dto";
import { ActualizarAsignarRMOPDto } from "../dtos/AsignarRoleModuloOpcionesPermisos/update-asignacionRMOP.dto";
import { AsignarRoleOpcionPermiso } from "../entities/asignar_role_modulo_opcion_permiso.entity";




export abstract class asignarRMOPRepository {

    abstract getAll(): Promise<AsignarRoleOpcionPermiso[]>;
    abstract getId(id: number):  Promise<AsignarRoleOpcionPermiso>;
    abstract crear(crearOpcionDto: CrearAsignacionRMOPDto ): Promise<AsignarRoleOpcionPermiso>;
    abstract update( dto: ActualizarAsignarRMOPDto) : Promise<AsignarRoleOpcionPermiso>;
    abstract getAsignacionPermisosRMOP( id: number): Promise<AsignarRoleOpcionPermiso[]>;
    abstract getValidarUsuario(id: number, ruta: string): Promise<boolean>; 
    abstract eliminar(id: number): Promise<void>;
}