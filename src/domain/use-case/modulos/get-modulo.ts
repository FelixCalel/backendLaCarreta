import { Modulo } from "../../entities/modulos.entity";
import { moduloRepository } from "../../repositories/modulo.repository";




export interface GetModuloUseCase {
    execute(): Promise<Modulo[]>;
}

export class GetModulo implements GetModuloUseCase {
    constructor(
        private readonly repository: moduloRepository
    ) {}

    execute(): Promise<Modulo[]> {
        return this.repository.getAll();
    }
}
