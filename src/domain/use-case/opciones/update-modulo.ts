import { Opcion } from "../../entities/opciones.entity";
import { opcionRepository } from "../../repositories/opcion.repository";


export interface ActualizarOpcionUseCase {
    execute(id: number, datosActualizar: any): Promise<Opcion>;
}

export class ActualizarOpcion implements ActualizarOpcionUseCase {
    constructor(
        private readonly repository: opcionRepository
    ) {}

    async execute(datosActualizar: any): Promise<Opcion> {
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
