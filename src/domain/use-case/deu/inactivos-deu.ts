import { Deudor } from '../../entities/deu.entity';
import { DeuRepository } from '../../repositories/deu.repository';
import { GetAllDeuUseCase } from './deu.case.inteface';

export class GetAllInactivosDeuCase implements GetAllDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(): Promise<Deudor[]> {
        return this.repository.getAllInactives();
    }
}
