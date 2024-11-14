import { CreatePaisDto } from "../../../domain/dtos/pais/create-pais";
import { Pais } from "../../../domain/entities/pais.entity";
import { PaisRepository } from "../../../domain/repositories/pais.repository";
import { CreatePaisUseCase } from "../../../domain/use-case/pais/pais.case";



export class CreatePaisCase implements CreatePaisUseCase {
    constructor(
        private readonly repository: PaisRepository
    ){}

    execute(dto: CreatePaisDto): Promise<Pais>{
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