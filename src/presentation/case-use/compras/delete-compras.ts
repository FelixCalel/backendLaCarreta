import { ComprasRepository } from "../../../domain/repositories/compras.repository";
import { DeleteComprasUseCase } from "../../../domain/use-case/compras/compras.case";

export class DeleteComprasCase implements DeleteComprasUseCase {
    constructor(
        private readonly repository: ComprasRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}