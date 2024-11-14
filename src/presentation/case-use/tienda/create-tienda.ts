import { CreateTiendaDto } from "../../../domain/dtos/tienda/crear-tienda.dto";
import { Tienda } from "../../../domain/entities/tienda.entity";
import { TiendaRepository } from "../../../domain/repositories/tienda.repository";
import { CreateTiendaUseCase } from "../../../domain/use-case/tienda/tienda.case";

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
