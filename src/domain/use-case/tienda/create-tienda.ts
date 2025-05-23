import { CreateTiendaDto } from "../../dtos/tienda/crear-tienda.dto";
import { Tienda } from "../../entities/tienda.entity";
import { TiendaRepository } from "../../repositories/tienda.repository";
import { CreateTiendaUseCase } from "./tienda.case.interface";

export class CreateTiendaCase implements CreateTiendaUseCase {
    constructor(
        private readonly repository: TiendaRepository
    ){}

    execute(dto: CreateTiendaDto): Promise<Tienda>{
        const result = this.repository.create(dto);
        try{
            console.log(result);
            return result;
        } catch(error){
            console.log("Error del servidor", error);
            return result;
        }
    }
}
