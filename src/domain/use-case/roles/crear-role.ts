
import { CrearRoleDto } from "../../dtos/roles/crear-role.dto";
import { Role } from "../../entities/roles.entity";
import { roleRepository } from "../../repositories/role.repository";



export interface CreateRoleUseCase {


    execute( dto: CrearRoleDto): Promise<Role>
}

export class CrearRole implements CreateRoleUseCase {

    constructor(
        private readonly repository: roleRepository
    ){}
    execute(dto: CrearRoleDto): Promise<Role> {
  
        const result = this.repository.crear(dto);
        try {
            console.log(result);
            return result 
        } catch (error) {

            console.log(error);

            return result;
        }

        
    }


}