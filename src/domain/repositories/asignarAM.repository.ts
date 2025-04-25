import { CreateAsignarAMDto } from "../dtos/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../dtos/asignarAreaMesa/update-AM.dto";
import { AsignarAreaMesa } from "../entities/asignarAreaMesa.entities";

export abstract class AsignarAMRepository {
    abstract create(asignarAM: CreateAsignarAMDto): Promise<AsignarAreaMesa>;
    abstract update(id: number, asignarAM: UpdateAsignarAMDto): Promise<AsignarAreaMesa>;
    abstract getById(id: number): Promise<AsignarAreaMesa | null>;
    abstract getAll(): Promise<AsignarAreaMesa[]>;
}