import { AsignarOpcionModulo } from "../../entities/asignar_opcion_modulo.entity";
import { asignarMORepository } from "../../repositories/asignarMO.repository";


export interface ActualizarAsignacionMOUseCase {
    execute(id: number, datosActualizar: any): Promise<AsignarOpcionModulo>;
}

export class ActualizarAsignacionMO implements ActualizarAsignacionMOUseCase {
    constructor(
        private readonly repository: asignarMORepository
    ) {}

    async execute(datosActualizar: any): Promise<AsignarOpcionModulo> {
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