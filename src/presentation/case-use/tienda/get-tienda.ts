import { Tienda } from "../../../domain/entities/tienda.entity";
import { TiendaRepository } from "../../../domain/repositories/tienda.repository";
import { GetAllTiendaUseCase } from "../../../domain/use-case/tienda/tienda.case";


export class GetAllTiendaCase implements GetAllTiendaUseCase {

    constructor(
        private readonly repository: TiendaRepository
    ){}

    execute(): Promise<Tienda[]> {
        return this.repository.getAll();
    }
}
