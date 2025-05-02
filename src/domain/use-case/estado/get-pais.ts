import { Estado } from "../../entities/estado.entity";
import { EstadoRepository } from "../../repositories/estado.repository";
import { GetAllEstadoUseCase } from "./estado.case.interface";


export class GetAllEstadoCase implements GetAllEstadoUseCase {

    constructor(
        private readonly repository: EstadoRepository
    ){}

    execute(): Promise<Estado[]> {
        return this.repository.getAll()
    }
}