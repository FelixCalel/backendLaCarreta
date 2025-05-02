import { EstadoRepository } from "../../repositories/estado.repository";
import { DeleteEstadoUseCase } from "./estado.case.interface";


export class DeleteEstadoCase implements DeleteEstadoUseCase {
    constructor(
        private readonly repository: EstadoRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}