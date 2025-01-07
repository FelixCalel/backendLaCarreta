import { Proveedor } from "../../entities/proveedor.entity";
import { proveedorRepository } from "../../repositories/proveedor.repository";


export interface ActualizarProveedorUseCase {
    execute(id: number, datosActualizar: any): Promise<Proveedor>;
}

export class ActualizarProveedor implements ActualizarProveedorUseCase {
    constructor(
        private readonly repository: proveedorRepository
    ) {}

    async execute(datosActualizar: any): Promise<Proveedor> {
        const results = this.repository.update(datosActualizar);

        try {
            console.log(results);
            return results as any;
        } catch (error) {
            console.error(error);
            return results as any;
        }
    }
}
