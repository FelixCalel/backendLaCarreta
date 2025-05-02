import { AsignacionArea } from "../../../entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../../dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../../dtos/produccion/asignarArea/update-AsigArea.dto";

export interface CreateAsignacionAreaUseCase {
    execute(dto: CreateAsignacionAreaDto): Promise<AsignacionArea>;
}

export interface GetAsignacionAreaByAreaUseCase {
    execute(id_area: number): Promise<AsignacionArea[]>;
}

export interface UpdateAsignacionAreaUseCase {
    execute(id: number, dto: UpdateAsignacionAreaDto): Promise<AsignacionArea>;
}