import { Pais } from "../../../domain/entities/pais.entity";
import { PaisRepository } from "../../../domain/repositories/pais.repository";
import { GetAllPaisUseCase } from "../../../domain/use-case/pais/pais.case";



export class GetAllPaisCase implements GetAllPaisUseCase {

    constructor(
        private readonly repository: PaisRepository
    ){}

    execute(): Promise<Pais[]> {
        return this.repository.getAll()
    }
}