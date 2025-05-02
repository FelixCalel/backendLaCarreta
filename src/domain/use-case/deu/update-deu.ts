import { UpdateDeuDto } from '../../dtos/deu/update-deu.dto';
import { Deudor } from '../../entities/deu.entity';
import { DeuRepository } from '../../repositories/deu.repository';
import { UpdateDeuUseCase } from './deu.case.inteface';

export class UpdateDeuCase implements UpdateDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(dto: UpdateDeuDto): Promise<Deudor> {
        return this.repository.updatedById(dto);
    }
}
