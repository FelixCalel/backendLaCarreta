import { Ciudad } from "../../../domain/entities/ciudad.entity";
import { CiudadRepository } from "../../../domain/repositories/ciudad.repository";
import { GetAllCiudadUseCase } from "../../../domain/use-case/ciudad/ciudad.case";

export class GetAllCiudadCase implements GetAllCiudadUseCase {

    constructor(
        private readonly repository: CiudadRepository
    ){}

    execute(): Promise<Ciudad[]> {
        return this.repository.getAll()
    }
}