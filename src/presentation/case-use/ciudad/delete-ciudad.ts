import { CiudadRepository } from "../../../domain/repositories/ciudad.repository";
import { DeleteCiudadUseCase } from "../../../domain/use-case/ciudad/ciudad.case";

export class DeleteCiudadCase implements DeleteCiudadUseCase {
    constructor(
        private readonly repository: CiudadRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}