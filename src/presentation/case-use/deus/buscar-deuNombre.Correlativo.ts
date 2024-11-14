import { FindDeuByCorrelativoOrNombreDto } from "../../../domain/dtos/deu/search-deu.dto";
import { Deudor } from "../../../domain/entities/deu.entity";
import { CustomError } from "../../../domain/errors/custom.error";
import { DeuRepository } from "../../../domain/repositories/deu.repository";

export class GetOneDeuByCorrelativoOrNombreCase {
    constructor(private readonly deuRepository: DeuRepository) {}

    public async execute(dto: FindDeuByCorrelativoOrNombreDto ): Promise<Deudor[]> {
        const { correlativo, nombre } = dto;

        if (!correlativo && !nombre) {
            throw CustomError.badRequest('Se requiere un correlativo o nombre para realizar la búsqueda.');
        }

        // Repositorio devuelve coincidencias
        const results = await this.deuRepository.findByCorrelativoOrNombre(correlativo, nombre);
        return results;  // Devolver la lista de coincidencias
    }
}
