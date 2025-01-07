import { proveedorRepository } from "../../repositories/proveedor.repository";


export interface EliminarProveedorUseCase {
    execute(id: number): Promise<void>;
}
 
export class EliminarProveedor implements EliminarProveedorUseCase {
    constructor(private readonly repository: proveedorRepository) {}

    async execute(id: number): Promise<void> {
        try {
            await this.repository.eliminar(id);
        } catch (error) {
            const err = error as Error;
            console.error(`Error al eliminar el módulo con ID ${id}:`, err.message);
            throw new Error(`Error al eliminar el módulo con ID ${id}: ${err.message}`);
        }
    }
}
