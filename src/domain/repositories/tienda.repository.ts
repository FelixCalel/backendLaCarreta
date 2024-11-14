import { Tienda } from "../../domain/entities/tienda.entity";
import { CreateTiendaDto } from "../dtos/tienda/crear-tienda.dto";
import { UpdateTiendaDto } from "../dtos/tienda/update-tienda.dto";


export abstract class TiendaRepository {
  
  abstract getAll(): Promise<Tienda[]>;
  abstract create(createTiendaDto: CreateTiendaDto): Promise<Tienda>;
  abstract updatedById(updateTiendaDto: UpdateTiendaDto): Promise<Tienda>;
  abstract getById(id: number): Promise<Tienda | null>;
  abstract delete(id: number): Promise<void>;
  abstract getByRuta(rutaId: number): Promise<Tienda[]>;  // Nuevo método
  abstract getByPais(paisId: number): Promise<Tienda[]>;

}
