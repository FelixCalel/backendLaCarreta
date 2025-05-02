import { ComprasRepository } from "../../repositories/compras.repository";
import { DeleteComprasUseCase } from "./compras.case.interface";

export class DeleteComprasCase implements DeleteComprasUseCase {
    constructor(
        private readonly repository: ComprasRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}