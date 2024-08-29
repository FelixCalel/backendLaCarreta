import { CreateEstadoDto } from "../../../domain/dtos/estado/crear.estado.dto";
import { Estado } from "../../../domain/entities/estado.entity";
import { EstadoRepository } from "../../../domain/repositories/estado.repository";
import { CreateEstadoUseCase } from "../../../domain/use-case/estado/estado.case";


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