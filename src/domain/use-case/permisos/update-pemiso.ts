import { Permiso } from "../../entities/permisos.entity";
import { permisoRepository } from "../../repositories/permiso.repository";



export interface ActualizarPermisoUseCase {
    execute(id: number, datosActualizar: any): Promise<Permiso>;
}

export class ActualizarPermiso implements ActualizarPermisoUseCase {
    constructor(
        private readonly repository: permisoRepository
    ) {}

    async execute(datosActualizar: any): Promise<Permiso> {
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
