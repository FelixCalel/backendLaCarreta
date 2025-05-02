import { Ruta } from "../../entities/ruta.entity";
import { RutaRepository } from "../../repositories/ruta.repository";
import { GetAllRutaUseCase } from "./ruta.case.interface";

export class GetAllRutaCase implements GetAllRutaUseCase {

    constructor(
        private readonly repository: RutaRepository
    ){}

    execute(): Promise<Ruta[]> {
        return this.repository.getAll();
    }
}
