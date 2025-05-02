import { AsignacionArea } from "../../../domain/entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/update-AsigArea.dto";
import { AsignarAreaRepository } from "../../../domain/repositories/produccion/asignarArea.repository";
import { AsignarAreaDatasourceImpl } from "../../datasource/produccion/asignarArea.datasource.impl";

export class AsignarAreaRepositoryImpl implements AsignarAreaRepository {
    constructor(private readonly datasource: AsignarAreaDatasourceImpl) {}

    async create(dto: CreateAsignacionAreaDto): Promise<AsignacionArea> {
        return this.datasource.create(dto);
    }

    async update(id: number, dto: UpdateAsignacionAreaDto): Promise<AsignacionArea> {
        return this.datasource.update(id, dto);
    }

    async getAllByAreaId(id_area: number): Promise<AsignacionArea[]> {
        return this.datasource.getAllByAreaId(id_area);
    }

    async existsAsignacionActiva(id_area: number, id_categoria: number, id_grupo: number): Promise<boolean> {
        return this.datasource.existsAsignacionActiva(id_area, id_categoria, id_grupo);
    }
}