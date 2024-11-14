import { AsignarOpcionModulo } from "../../entities/asignar_opcion_modulo.entity";
import { asignarMORepository } from "../../repositories/asignarMO.repository";


export interface GetAsignacionMOUseCase {
    execute(): Promise<AsignarOpcionModulo[]>;
}

export class GetAsignacionMO implements GetAsignacionMOUseCase {
    constructor(
        private readonly repository: asignarMORepository
    ) {}

    execute(): Promise<AsignarOpcionModulo[]> {
        return this.repository.getAll();
    }
}
