import { CreateEstadoDto } from "../../dtos/estado/crear.estado.dto";
import { Estado } from "../../entities/estado.entity";
import { EstadoRepository } from "../../repositories/estado.repository";
import { CreateEstadoUseCase } from "./estado.case.interface";


export class CreateEstadoCase implements CreateEstadoUseCase {
    constructor(
        private readonly repository: EstadoRepository
    ){}

    execute(dto: CreateEstadoDto): Promise<Estado>{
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