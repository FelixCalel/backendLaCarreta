import { CreateRutaDto } from "../../dtos/ruta/crear-ruta.dto";
import { Ruta } from "../../entities/ruta.entity";
import { RutaRepository } from "../../repositories/ruta.repository";
import { CreateRutaUseCase } from "./ruta.case.interface";

export class CreateRutaCase implements CreateRutaUseCase {
    constructor(
        private readonly repository: RutaRepository
    ){}

    execute(dto: CreateRutaDto): Promise<Ruta> {
        const result = this.repository.create(dto);
        try {
            console.log(result);
            return result;
        } catch (error) {
            console.log("Error del servidor", error);
            return result;
        }
    }
}
