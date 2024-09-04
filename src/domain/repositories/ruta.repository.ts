import { Ruta } from "../../domain/entities/ruta.entity";
import { CreateRutaDto } from "../dtos/ruta/crear-ruta.dto";
import { UpdateRutaDto } from "../dtos/ruta/update-ruta.dto";

export abstract class RutaRepository {
  
  abstract getAll(): Promise<Ruta[]>;
  abstract create(createRutaDto: CreateRutaDto): Promise<Ruta>;
  abstract updatedById(updateRutaDto: UpdateRutaDto): Promise<Ruta>;
  abstract getById(id: number): Promise<Ruta | null>;
  abstract delete(id: number): Promise<void>;

}
