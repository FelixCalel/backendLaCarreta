import { CreateTipoEstadoDto } from "../dtos/tipoEstado/crear-tipoEstado.dto";
import { UpdateTipoEstadoDto } from "../dtos/tipoEstado/update-tipoEstado.dto";
import { TipoEstado } from "../entities/TipoEstado.entity";

export abstract class TipoEstadoRepository {
  
  abstract getAll(): Promise<TipoEstado[]>;
  abstract create(createTipoEstadoDto: CreateTipoEstadoDto): Promise<TipoEstado>;
  abstract updatedById(updateTipoEstadoDto: UpdateTipoEstadoDto): Promise<TipoEstado>;
  abstract getById(id: number): Promise<TipoEstado | null>;
  abstract delete(id: number): Promise<void>;

}
