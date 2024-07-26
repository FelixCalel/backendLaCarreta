import { PaisRepository } from "../../../domain/repositories/pais.repository";
import { DeletePaisUseCase } from "../../../domain/use-case/pais/pais.case";



export class DeletePaisCase implements DeletePaisUseCase {
    constructor(
        private readonly repository: PaisRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}