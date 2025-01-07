import { Proveedor } from "../../entities/proveedor.entity";
import { proveedorRepository } from "../../repositories/proveedor.repository";

export interface GetProveedorUseCase {
    execute(): Promise<Proveedor[]>;
}

export class GetProveedor implements GetProveedorUseCase {
    executeById(id: number) {
        throw new Error('Method not implemented.');
    }
    constructor(
        private readonly repository: proveedorRepository
    ) {}

    execute(): Promise<Proveedor[]> {
        return this.repository.getAll();
    }
}
