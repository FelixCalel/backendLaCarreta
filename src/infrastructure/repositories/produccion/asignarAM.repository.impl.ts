import { AsignarAMRepository } from "../../../domain/repositories/produccion/asignarAM.repository";
import { CreateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/update-AM.dto";
import { AsignarAreaMesa } from "../../../domain/entities/produccion/asignarAreaMesa.entities";
import { AsignarAMDatasourceImpl } from "../../datasource/produccion/asignarAM.datasource.impl";

export class AsignarAMRepositoryImpl implements AsignarAMRepository {
    constructor(private readonly datasource: AsignarAMDatasourceImpl) {}

    async create(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa> {
        return this.datasource.create(dto);
    }

    async update(id: number, dto: UpdateAsignarAMDto): Promise<AsignarAreaMesa> {
        return this.datasource.update(id, dto);
    }

    async desasignar(id: number, update_by: number): Promise<AsignarAreaMesa> {
        return this.datasource.desasignar(id, update_by);
    }

    async getAllByAreaId(id_area: number): Promise<AsignarAreaMesa[]> {
        return this.datasource.getAllByAreaId(id_area);
    }

    async existsMesaAsignada(id_mesa: number): Promise<boolean> {
        return this.datasource.existsMesaAsignada(id_mesa);
    }

}