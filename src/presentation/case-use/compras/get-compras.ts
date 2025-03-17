import { Compras } from "../../../domain/entities/compras.entity";
import { ComprasRepository } from "../../../domain/repositories/compras.repository";
import { GetAllComprasUseCase } from "../../../domain/use-case/compras/compras.case";

export class GetAllComprasCase implements GetAllComprasUseCase {

    constructor(
        private readonly repository: ComprasRepository
    ) { }

    execute(roleId: number): Promise<Compras[]> {
        return this.repository.getAll(roleId);  // Llamamos a repository.getAll con roleId
    }
}
