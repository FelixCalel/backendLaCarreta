import { RutaRepository } from "../../repositories/ruta.repository";
import { DeleteRutaUseCase } from "./ruta.case.interface";

export class DeleteRutaCase implements DeleteRutaUseCase {
    constructor(
        private readonly repository: RutaRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
