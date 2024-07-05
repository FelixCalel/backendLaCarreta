import { UpdateDeuDto } from '../../../domain/dtos/deu/update-deu.dto';
import { DeuEntity } from '../../../domain/entities/deu.entity';
import { DeuRepository } from '../../../domain/repositories/deu.repository';
import { UpdateDeuUseCase } from '../../../domain/use-case/deu/deu.case';

export class UpdateDeuCase implements UpdateDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(dto: UpdateDeuDto): Promise<DeuEntity> {
        return this.repository.updatedById(dto);
    }
}
