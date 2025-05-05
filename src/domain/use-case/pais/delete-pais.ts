import { PaisRepository } from "../../repositories/pais.repository";
import { DeletePaisUseCase } from "./pais.case.interface";



export class DeletePaisCase implements DeletePaisUseCase {
    constructor(
        private readonly repository: PaisRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}