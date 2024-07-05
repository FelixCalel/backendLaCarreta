import { DeuEntity } from '../../../domain/entities/deu.entity';
import { DeuRepository } from '../../../domain/repositories/deu.repository';
import { GetAllDeuUseCase } from '../../../domain/use-case/deu/deu.case';

export class GetAllInactivosDeuCase implements GetAllDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(): Promise<DeuEntity[]> {
        return this.repository.getAllInactives();
    }
}
