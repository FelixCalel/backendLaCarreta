import { TiendaRepository } from "../../../domain/repositories/tienda.repository";
import { DeleteTiendaUseCase } from "../../../domain/use-case/tienda/tienda.case";


export class DeleteTiendaCase implements DeleteTiendaUseCase {
    constructor(
        private readonly repository: TiendaRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
