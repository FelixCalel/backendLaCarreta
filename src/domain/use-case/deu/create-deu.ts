import { CreateDeuDto } from '../../dtos/deu/crear-deu.dto';
import { Deudor } from '../../entities/deu.entity';
import { DeuRepository } from '../../repositories/deu.repository';
import { CreateDeuUseCase } from './deu.case.inteface';


export class CreateDeuCase implements CreateDeuUseCase {
    constructor(
        private readonly repository: DeuRepository
    ){}

    execute(dto: CreateDeuDto): Promise<Deudor>{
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