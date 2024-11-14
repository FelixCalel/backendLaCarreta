import { CrearRoleDto } from "../../domain/dtos/roles/crear-role.dto";
import { ActualizarRoleDto } from "../../domain/dtos/roles/update-role.dto";
import { Role } from "../../domain/entities/roles.entity";
import { roleRepository } from "../../domain/repositories/role.repository";
import { RoleDataSourceImpl } from "../datasource/role.datasource.impl";





export class RoleRepositoryImpl implements roleRepository {


    constructor(
        private readonly datasoruce: RoleDataSourceImpl
    ){}

    getAll(): Promise<Role[]> {
        return  this.datasoruce.listar();
    }

   async  getId(id: number): Promise<Role>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearRoleDto: CrearRoleDto): Promise<Role>{
        return await this.datasoruce.crear(crearRoleDto);

    }

    async update(dto: ActualizarRoleDto): Promise<Role>{
        return await this.datasoruce.update(dto);

    }

    async eliminar(id: number): Promise<void>{
        return await this.datasoruce.eliminar(id);
    }
}