import { AreaRepository } from "../../domain/repositories/area.repository";
import { CreateAreaDto } from "../../domain/dtos/area/create-area.dto";
import { UpdateAreaDto } from "../../domain/dtos/area/update-area.dto";
import { Area } from "../../domain/entities/area.entities";
import { AreaDatasourceImpl } from "../datasource/area.datasource.impl";


export class AreaRepositoryImpl implements AreaRepository {
    constructor(private readonly datasource: AreaDatasourceImpl) {}
  
    async create(dto: CreateAreaDto): Promise<Area> {
      return this.datasource.create(dto);
    }
  
    async update(id: number, dto: UpdateAreaDto): Promise<Area> {
      return this.datasource.update(id, dto);
    }
  
    async getAll(): Promise<Area[]> {
      return this.datasource.getAll();
    }
  
    async getById(id: number): Promise<Area> {
      const area = await this.datasource.getById(id);
      if (!area) {
        throw new Error(`Area with id ${id} not found`);
      }
      return area;
    }
  }