import { CrearProveedorDto } from "../../dtos/Proveedores/crear-proveedor.dto";
import { Proveedor } from "../../entities/proveedor.entity";
import { proveedorRepository } from "../../repositories/proveedor.repository";


export interface CreateProveedorUseCase {
    execute( dto: CrearProveedorDto): Promise<Proveedor>
}

export class CrearProveedor implements CreateProveedorUseCase {

    constructor(
        private readonly repository: proveedorRepository
    ){}
    execute(dto: CrearProveedorDto): Promise<Proveedor> {
  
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