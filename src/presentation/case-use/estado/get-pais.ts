import { Estado } from "../../../domain/entities/estado.entity";
import { EstadoRepository } from "../../../domain/repositories/estado.repository";
import { GetAllEstadoUseCase } from "../../../domain/use-case/estado/estado.case";


export class GetAllEstadoCase implements GetAllEstadoUseCase {

    constructor(
        private readonly repository: EstadoRepository
    ){}

    execute(): Promise<Estado[]> {
        return this.repository.getAll()
    }
}