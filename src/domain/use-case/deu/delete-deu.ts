import { DeuRepository } from '../../repositories/deu.repository';
import { DeleteDeuUseCase } from './deu.case.inteface';

export class DeleteDeuCase implements DeleteDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
