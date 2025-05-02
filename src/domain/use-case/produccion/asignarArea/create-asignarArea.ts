import { AsignacionArea } from "../../../entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../../dtos/produccion/asignarArea/create-AsigArea.dto";
import { AsignarAreaRepository } from "../../../repositories/produccion/asignarArea.repository";
import { CreateAsignacionAreaUseCase } from "./interface";

export class CreateAsignacionArea implements CreateAsignacionAreaUseCase {
    constructor(private readonly repository: AsignarAreaRepository) {}

    async execute(dto: CreateAsignacionAreaDto): Promise<AsignacionArea> {
        const exists = await this.repository.existsAsignacionActiva(dto.id_area, dto.id_categoria, dto.id_grupo);
        if (exists) throw new Error("Ya existe una asignación activa con esos valores.");

        return await this.repository.create(dto);
    }
}