import { AsignarAreaMesa } from "../../entities/produccion/asignarAreaMesa.entities";
import { CreateAsignarAMDto } from "../../dtos/produccion/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../dtos/produccion/asignarAreaMesa/update-AM.dto";

export abstract class AsignarAMDataSource {
    abstract getAllByAreaId(id_area: number): Promise<AsignarAreaMesa[]>;
    abstract create(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa>;
    abstract update(id: number, dto: UpdateAsignarAMDto): Promise<AsignarAreaMesa>;
    abstract desasignar(id: number, update_by: number): Promise<AsignarAreaMesa>;
    abstract existsMesaAsignada(id_mesa: number): Promise<boolean>;
  }
