import { Compras } from "../../entities/compras.entity";
import { ComprasRepository } from "../../repositories/compras.repository";
import { GetAllComprasUseCase } from "./compras.case.interface";

export class GetAllComprasCase implements GetAllComprasUseCase {

    constructor(
        private readonly repository: ComprasRepository
    ) { }

    execute(roleId: number): Promise<Compras[]> {
        return this.repository.getAll(roleId);  // Llamamos a repository.getAll con roleId
    }
}
