import { CreateComprasDto } from "../../dtos/compras/create-compras";
import { Compras } from "../../entities/compras.entity";
import { ComprasRepository } from "../../repositories/compras.repository";
import { CreateCompraUseCase } from "./compras.case.interface";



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