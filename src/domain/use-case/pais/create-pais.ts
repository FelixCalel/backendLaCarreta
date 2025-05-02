import { CreatePaisDto } from "../../dtos/pais/create-pais";
import { Pais } from "../../entities/pais.entity";
import { PaisRepository } from "../../repositories/pais.repository";
import { CreatePaisUseCase } from "./pais.case.interface";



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