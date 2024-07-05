import { CreateDeuDto } from '../../../domain/dtos/deu/crear-deu.dto';
import { DeuEntity } from '../../../domain/entities/deu.entity';
import { DeuRepository } from '../../../domain/repositories/deu.repository';
import { CreateDeuUseCase } from '../../../domain/use-case/deu/deu.case';


export class CreateDeuCase implements CreateDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(dto: CreateDeuDto): Promise<DeuEntity>{
        // console.log(dto);
        const result = this.repository.create(dto);
        try{
            console.log(result);
            return result
        }catch(error){
            console.log("Error del servidor",error);
            return result;
        }
    }

}