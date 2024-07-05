import { DeuEntity } from '../../../domain/entities/deu.entity';
import { DeuRepository } from '../../../domain/repositories/deu.repository';
import { GetAllDeuUseCase } from '../../../domain/use-case/deu/deu.case';


export class GetAllDeuCase implements GetAllDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(): Promise<DeuEntity[]> {
        return this.repository.getAll()
    }
}

export class GetAllDeuActivesCase implements GetAllDeuUseCase{
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(): Promise<DeuEntity[]> {
        return this.repository.getAllActives()
    }
}