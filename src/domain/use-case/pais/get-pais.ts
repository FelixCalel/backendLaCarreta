import { Pais } from "../../entities/pais.entity";
import { PaisRepository } from "../../repositories/pais.repository";
import { GetAllPaisUseCase } from "./pais.case.interface";



export class GetAllPaisCase implements GetAllPaisUseCase {

    constructor(
        private readonly repository: PaisRepository
    ){}

    execute(): Promise<Pais[]> {
        return this.repository.getAll()
    }
}