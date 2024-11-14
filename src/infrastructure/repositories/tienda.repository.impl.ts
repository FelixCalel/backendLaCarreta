import { TiendaDatasource } from "../../domain/datasources/tienda.datasource";
import { CreateTiendaDto } from "../../domain/dtos/tienda/crear-tienda.dto";
import { UpdateTiendaDto } from "../../domain/dtos/tienda/update-tienda.dto";

import { Tienda } from "../../domain/entities/tienda.entity";
import { TiendaRepository } from "../../domain/repositories/tienda.repository";


export class TiendaRepositoryImpl implements TiendaRepository {
    constructor(private readonly datasource: TiendaDatasource) { }

    getAll(): Promise<Tienda[]> {
        return this.datasource.getAll();
    }

    async create(createTiendaDto: CreateTiendaDto): Promise<Tienda> {
        return await this.datasource.create(createTiendaDto);
    }

    updatedById(updateTiendaDto: UpdateTiendaDto): Promise<Tienda> {
        return this.datasource.updatedById(updateTiendaDto);
    }
    
    async getById(id: number): Promise<Tienda | null> {
        return await this.datasource.getById(id);
    }
    
    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }

    async getByRuta(rutaId: number): Promise<Tienda[]> {
        return this.datasource.getByRuta(rutaId);  // Delegamos la tarea a la fuente de datos
    }

    async getByPais(paisId: number): Promise<Tienda[]> {
        return this.datasource.getByPais(paisId);  // Delegamos la tarea a la fuente de datos
    }

}
