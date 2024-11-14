import { Ruta } from "../../../domain/entities/ruta.entity";
import { RutaRepository } from "../../../domain/repositories/ruta.repository";
import { GetAllRutaUseCase } from "../../../domain/use-case/ruta/ruta.case";

export class GetAllRutaCase implements GetAllRutaUseCase {

    constructor(
        private readonly repository: RutaRepository
    ){}

    execute(): Promise<Ruta[]> {
        return this.repository.getAll();
    }
}
