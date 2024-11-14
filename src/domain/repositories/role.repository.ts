
import { CrearRoleDto } from "../dtos/roles/crear-role.dto";
import { ActualizarRoleDto } from "../dtos/roles/update-role.dto";
import { Role } from "../entities/roles.entity";





export abstract class roleRepository {

    abstract getAll(): Promise<Role[]>;
    abstract getId(id: number):  Promise<Role>;
    abstract crear(crearEmpresaDto: CrearRoleDto ): Promise<Role>;
    abstract update( dto: ActualizarRoleDto) : Promise<Role>;
    abstract eliminar(id: number): Promise<void>;

}