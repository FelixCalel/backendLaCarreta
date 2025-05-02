import { TiendaRepository } from "../../repositories/tienda.repository";
import { DeleteTiendaUseCase } from "./tienda.case.interface";


export class DeleteTiendaCase implements DeleteTiendaUseCase {
    constructor(
        private readonly repository: TiendaRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
