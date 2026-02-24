import { AsignacionArea } from "../../../domain/entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/update-AsigArea.dto";
import { BulkAssignAreaDto } from "../../../domain/dtos/produccion/asignarArea/bulk-assign-area.dto";
import { BulkRemoveAreaDto } from "../../../domain/dtos/produccion/asignarArea/bulk-remove-area.dto";
import { AsignarAreaRepository } from "../../../domain/repositories/produccion/asignarArea.repository";
import { AsignarAreaDatasourceImpl } from "../../datasource/produccion/asignarArea.datasource.impl";

export class AsignarAreaRepositoryImpl implements AsignarAreaRepository {
    constructor(private readonly datasource: AsignarAreaDatasourceImpl) { }

    async create(dto: CreateAsignacionAreaDto): Promise<AsignacionArea> {
        return this.datasource.create(dto);
    }

    async update(id: number, dto: UpdateAsignacionAreaDto): Promise<AsignacionArea> {
        return this.datasource.update(id, dto);
    }

    async getAllByAreaId(id_area: number): Promise<AsignacionArea[]> {
        return this.datasource.getAllByAreaId(id_area);
    }

    async existsAsignacionActiva(productoId: number): Promise<boolean> {
        return this.datasource.existsAsignacionActiva(productoId);
    }

    async bulkAssignByClassification(dto: BulkAssignAreaDto): Promise<number> {
        return this.datasource.bulkAssignByClassification(dto);
    }

    async bulkRemoveByClassification(dto: BulkRemoveAreaDto): Promise<number> {
        return this.datasource.bulkRemoveByClassification(dto);
    }
}