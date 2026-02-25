import { AsignacionArea } from "../../entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../dtos/produccion/asignarArea/update-AsigArea.dto";
import { BulkAssignAreaDto } from "../../dtos/produccion/asignarArea/bulk-assign-area.dto";
import { BulkRemoveAreaDto } from "../../dtos/produccion/asignarArea/bulk-remove-area.dto";

export abstract class AsignacionAreaDataSource {
    abstract create(dto: CreateAsignacionAreaDto): Promise<AsignacionArea>;
    abstract update(id: number, dto: UpdateAsignacionAreaDto): Promise<AsignacionArea>;
    abstract getAllByAreaId(id_area: number): Promise<AsignacionArea[]>;
    abstract existsAsignacionActiva(productoId: number): Promise<boolean>;
    abstract bulkAssignByClassification(dto: BulkAssignAreaDto): Promise<number>;
    abstract bulkRemoveByClassification(dto: BulkRemoveAreaDto): Promise<number>;
}
