import { CreateCiudadDto } from "../dtos/ciudad/create-ciudad";
import { UpdateCiudadDto } from "../dtos/ciudad/update.ciudad";
import { Ciudad } from "../entities/ciudad.entity";

export abstract class CiudadDatasource {
  abstract create(createCiudadDto: CreateCiudadDto): Promise<Ciudad>;
  abstract updatedById(updateCiudadDto: UpdateCiudadDto): Promise<Ciudad>;
  abstract getAll(): Promise<Ciudad[]>;
  abstract getById(id: number): Promise<Ciudad | null>;
  abstract delete(id: number): Promise<void>;
}
