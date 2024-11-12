import { asignarRMOPDataSource } from "../../domain/datasources/asignarRMOP.datasource";
import { CrearAsignacionRMOPDto } from "../../domain/dtos/AsignarRoleModuloOpcionesPermisos/crear-asignacionRMOP.dto";
import { ActualizarAsignarRMOPDto } from "../../domain/dtos/AsignarRoleModuloOpcionesPermisos/update-asignacionRMOP.dto";
import { AsignarRoleOpcionPermiso } from "../../domain/entities/asignar_role_modulo_opcion_permiso.entity.js";


export class AsignarRMOPRepositoryImpl implements AsignarRMOPRepositoryImpl {

    constructor(
        private readonly datasoruce: asignarRMOPDataSource
    ){}

    getAll(): Promise<AsignarRoleOpcionPermiso[]> {
        return  this.datasoruce.listar();
    }

    async  getId(id: number): Promise<AsignarRoleOpcionPermiso>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearAsignacionRMOPDto: CrearAsignacionRMOPDto): Promise<AsignarRoleOpcionPermiso>{
        return await this.datasoruce.crear(crearAsignacionRMOPDto);
    }

    async update(dto: ActualizarAsignarRMOPDto): Promise<AsignarRoleOpcionPermiso>{
        return await this.datasoruce.update(dto);
    }

    async getValidarUsuario(id: number, ruta: string): Promise<boolean> {
        return await this.datasoruce.getValidarUsuario(id, ruta);
    }

    async getAsignacionPermisosRMOP(id: number): Promise<AsignarRoleOpcionPermiso[]> {
        return await this.datasoruce.getAsignacionPermisosRMOP(id);
    }

    async eliminar(id: number): Promise<void> {
        return await this.datasoruce.eliminar(id);
    }
}
