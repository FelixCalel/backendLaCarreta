import { CrearAsignacionRMOPDto } from "../dtos/AsignarRoleModuloOpcionesPermisos/crear-asignacionRMOP.dto";
import { ActualizarAsignarRMOPDto } from "../dtos/AsignarRoleModuloOpcionesPermisos/update-asignacionRMOP.dto";
import { AsignarRoleOpcionPermiso } from "../entities/asignar_role_modulo_opcion_permiso.entity";




export abstract class asignarRMOPDataSource {
    abstract listar(): Promise<AsignarRoleOpcionPermiso[]>;
    abstract getId(id: number): Promise<AsignarRoleOpcionPermiso>;
    abstract crear(crearEmpresaDto: CrearAsignacionRMOPDto): Promise<AsignarRoleOpcionPermiso>;
    abstract update(dto: ActualizarAsignarRMOPDto): Promise<AsignarRoleOpcionPermiso>;
    abstract getAsignacionPermisosRMOP(id: number): Promise<AsignarRoleOpcionPermiso[]>;  // Este método es necesario
    abstract getValidarUsuario(id: number, ruta: string): Promise<boolean>;
    abstract eliminar(id: number): Promise<void>;
}
