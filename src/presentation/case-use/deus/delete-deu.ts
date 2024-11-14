import { DeuRepository } from '../../../domain/repositories/deu.repository';
import { DeleteDeuUseCase } from '../../../domain/use-case/deu/deu.case';

export class DeleteDeuCase implements DeleteDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
