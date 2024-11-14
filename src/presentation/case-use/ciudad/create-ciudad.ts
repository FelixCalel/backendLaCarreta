import { CreateCiudadDto } from "../../../domain/dtos/ciudad/create-ciuad";
import { Ciudad } from "../../../domain/entities/ciudad.entity";
import { CiudadRepository } from "../../../domain/repositories/ciudad.repository";
import { CreateCiudadUseCase } from "../../../domain/use-case/ciudad/ciudad.case";


export class CreateCiudadCase implements CreateCiudadUseCase {
    constructor(
        private readonly repository: CiudadRepository
    ){}

    execute(dto: CreateCiudadDto): Promise<Ciudad>{
     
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