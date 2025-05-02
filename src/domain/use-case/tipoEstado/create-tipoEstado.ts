import { CreateTipoEstadoDto } from "../../dtos/tipoEstado/crear-tipoEstado.dto";
import { TipoEstado } from "../../entities/TipoEstado.entity";
import { TipoEstadoRepository } from "../../repositories/tipoEstado.repository";
import { CreateTipoEstadoUseCase } from "./tipoEstado-case.interface";

export class CreateTipoEstadoCase implements CreateTipoEstadoUseCase {
    constructor(
        private readonly repository: TipoEstadoRepository
    ){}

    async execute(dto: CreateTipoEstadoDto): Promise<TipoEstado> {
        try {
            const result = await this.repository.create(dto);
            console.log("TipoEstado creado exitosamente:", result);
            return result;
        } catch (error) {
            console.error("Error al crear el TipoEstado:", error);
            throw new Error("Error del servidor al crear el TipoEstado");
        }
    }
}
