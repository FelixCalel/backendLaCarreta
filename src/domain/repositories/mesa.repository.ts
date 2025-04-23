import { CreateMesaDTO, UpdateMesaDTO } from "../dtos/mesa/mesa.dto";
import { Mesa } from "../entities/mesa.entities";

export abstract class MesaRepository {
    abstract CreateMesaDTO(dto: CreateMesaDTO): Promise<boolean>;
    abstract UpdateMesaDTO(dto: UpdateMesaDTO, id: number): Promise<boolean | void>;
    abstract getById(id: number): Promise<Mesa | null>;
    abstract getAll(): Promise<Mesa[]>;
}