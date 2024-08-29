import { EstadoRepository } from "../../../domain/repositories/estado.repository";
import { DeleteEstadoUseCase } from "../../../domain/use-case/estado/estado.case";


export class DeleteEstadoCase implements DeleteEstadoUseCase {
    constructor(
        private readonly repository: EstadoRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}