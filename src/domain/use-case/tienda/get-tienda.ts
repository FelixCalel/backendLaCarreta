import { Tienda } from "../../entities/tienda.entity";
import { TiendaRepository } from "../../repositories/tienda.repository";
import { GetAllTiendaUseCase } from "./tienda.case.interface";


export class GetAllTiendaCase implements GetAllTiendaUseCase {

    constructor(
        private readonly repository: TiendaRepository
    ){}

    execute(): Promise<Tienda[]> {
        return this.repository.getAll();
    }
}
