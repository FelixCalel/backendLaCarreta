import { FindOneDeuDto } from "../../../domain/dtos/deu/buscar-deu.dto";
import { UpdateDeuDto } from "../../../domain/dtos/deu/update-deu.dto";
import { DeuEntity } from "../../../domain/entities/deu.entity";
import { DeuRepository } from "../../../domain/repositories/deu.repository";
import { GetDeuUseCase } from "../../../domain/use-case/deu/deu.case";


export class GetOneDeuCase implements GetDeuUseCase{

    constructor(
        public readonly repository: DeuRepository
    ){}

    execute(id: FindOneDeuDto): Promise<DeuEntity | undefined> {
        return this.repository.findById( id )
    }
    
}