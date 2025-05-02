import { FindOneDeuDto } from "../../dtos/deu/buscar-deu.dto";
import { Deudor } from "../../entities/deu.entity";
import { DeuRepository } from "../../repositories/deu.repository";
import { GetDeuUseCase } from "./deu.case.inteface";


export class GetOneDeuCase implements GetDeuUseCase{

    constructor(
        public readonly repository: DeuRepository
    ){}

    execute(id: FindOneDeuDto): Promise<Deudor | undefined> {
        return this.repository.findById( id )
    }
    
}