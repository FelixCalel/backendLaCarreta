import { AsignacionArea } from "../../entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../dtos/produccion/asignarArea/update-AsigArea.dto";

export abstract class AsignacionAreaDataSource {
    abstract create(dto: CreateAsignacionAreaDto): Promise<AsignacionArea>;
    abstract update(id: number, dto: UpdateAsignacionAreaDto): Promise<AsignacionArea>;
    abstract getAllByAreaId(id_area: number): Promise<AsignacionArea[]>;
    abstract existsAsignacionActiva(id_area: number, id_categoria: number, id_grupo: number): Promise<boolean>;

}
