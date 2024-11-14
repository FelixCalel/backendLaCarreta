import { Permiso } from "../../entities/permisos.entity";
import { permisoRepository } from "../../repositories/permiso.repository";


export interface GetPermisoUseCase {
    execute(): Promise<Permiso[]>;
}

export class GetPermiso implements GetPermisoUseCase {
    constructor(
        private readonly repository: permisoRepository
    ) {}

    execute(): Promise<Permiso[]> {
        return this.repository.getAll();
    }
}