import { Opcion } from "../../entities/opciones.entity";
import { opcionRepository } from "../../repositories/opcion.repository";




export interface GetOpcionUseCase {
    execute(): Promise<Opcion[]>;
}

export class GetOpcion implements GetOpcionUseCase {
    constructor(
        private readonly repository: opcionRepository
    ) {}

    execute(): Promise<Opcion[]> {
        return this.repository.getAll();
    }
}
