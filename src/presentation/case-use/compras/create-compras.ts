import { CreateComprasDto } from "../../../domain/dtos/compras/create-compras";
import { Compras } from "../../../domain/entities/compras.entity";
import { ComprasRepository } from "../../../domain/repositories/compras.repository";
import { CreateCompraUseCase } from "../../../domain/use-case/compras/compras.case";



export class CreateComprasCase implements CreateCompraUseCase {
    constructor(
        private readonly repository: ComprasRepository
    ){}

    execute(dto: CreateComprasDto): Promise<Compras>{
     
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