import { CiudadRepository } from "../../repositories/ciudad.repository";
import { DeleteCiudadUseCase } from "./ciudad.case.interface";

export class DeleteCiudadCase implements DeleteCiudadUseCase {
    constructor(
        private readonly repository: CiudadRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}