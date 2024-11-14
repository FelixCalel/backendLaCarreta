import { TipoEstadoRepository } from "../../../domain/repositories/tipoEstado.repository";
import { DeleteTipoEstadoUseCase } from "../../../domain/use-case/tipoEstado/tipoEstado-case";

export class DeleteTipoEstadoCase implements DeleteTipoEstadoUseCase {
    constructor(
        private readonly repository: TipoEstadoRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
