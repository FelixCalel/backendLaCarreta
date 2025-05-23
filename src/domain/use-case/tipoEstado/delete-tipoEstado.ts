import { TipoEstadoRepository } from "../../repositories/tipoEstado.repository";
import { DeleteTipoEstadoUseCase } from "./tipoEstado-case.interface";

export class DeleteTipoEstadoCase implements DeleteTipoEstadoUseCase {
    constructor(
        private readonly repository: TipoEstadoRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
