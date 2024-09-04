import { RutaRepository } from "../../../domain/repositories/ruta.repository";
import { DeleteRutaUseCase } from "../../../domain/use-case/ruta/ruta.case";

export class DeleteRutaCase implements DeleteRutaUseCase {
    constructor(
        private readonly repository: RutaRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
