import { CreateRutaDto } from "../../../domain/dtos/ruta/crear-ruta.dto";
import { Ruta } from "../../../domain/entities/ruta.entity";
import { RutaRepository } from "../../../domain/repositories/ruta.repository";
import { CreateRutaUseCase } from "../../../domain/use-case/ruta/ruta.case";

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
