import { CreateAsignarAMDto } from "../../../dtos/produccion/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../../dtos/produccion/asignarAreaMesa/update-AM.dto";
import { AsignarAreaMesa } from "../../../entities/produccion/asignarAreaMesa.entities";


export interface CreateAsignarAMUseCase {
    execute(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa>;
}

export interface UpdateAsignarAMUseCase {
    execute(id: number, dto: UpdateAsignarAMDto): Promise<AsignarAreaMesa>;
}

export interface GetAreasAsignadasUseCase {
    execute(id_area: number): Promise<AsignarAreaMesa[]>;
}

export interface DesasignarMesaUseCase {
    execute(id: number, update_by: number): Promise<AsignarAreaMesa>;
}

export interface ExisteMesaAsignadaUseCase {
    execute(id_mesa: number): Promise<boolean>;
}
