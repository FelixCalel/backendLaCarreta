import { Modulo } from "../../entities/modulos.entity";
import { moduloRepository } from "../../repositories/modulo.repository";

export interface ActualizarModuloUseCase {
    execute(id: number, datosActualizar: any): Promise<Modulo>;
}

export class ActualizarModulo implements ActualizarModuloUseCase {
    constructor(
        private readonly repository: moduloRepository
    ) {}

    async execute(datosActualizar: any): Promise<Modulo> {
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
