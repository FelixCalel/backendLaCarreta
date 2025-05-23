import { prisma } from "../../../data/postgres";
import { AreaDataSource } from "../../../domain/datasources/produccion/area.datasource";
import { Area } from "../../../domain/entities/produccion/area.entities";
import { CreateAreaDto } from "../../../domain/dtos/produccion/area/create-area.dto";
import { UpdateAreaDto } from "../../../domain/dtos/produccion/area/update-area.dto";


export class AreaDatasourceImpl implements AreaDataSource {
  
    async create(dto: CreateAreaDto): Promise<Area> {
      const newArea = await prisma.prod_area.create({
        data: {
          encargado_id: dto.encargado,
          opcion_id: dto.opcion,
          create_at: dto.create_at,
          update_at: dto.update_at,
          create_by: dto.create_by,
          update_by: dto.update_by,
          state: dto.state
        }
      });
  
      return Area.fromObject(newArea);
    }
  
    async update(id: number, dto: UpdateAreaDto): Promise<Area> {
      const updatedArea = await prisma.prod_area.update({
        where: { id },
        data: {
          ...(dto.encargado !== undefined && { encargado_id: dto.encargado }),
          ...(dto.opcion !== undefined && { opcion_id: dto.opcion }),
          ...(dto.create_at !== undefined && { create_at: dto.create_at }),
          ...(dto.update_at !== undefined && { update_at: dto.update_at }),
          ...(dto.create_by !== undefined && { create_by: dto.create_by }),
          ...(dto.update_by !== undefined && { update_by: dto.update_by }),
          ...(dto.state !== undefined && { state: dto.state })
        }
      });
  
      return Area.fromObject(updatedArea);
    }
  
    async getAll(): Promise<Area[]> {
      const areas = await prisma.prod_area.findMany(
        { where: { state: true } } 
      );
      return areas.map(Area.fromObject);
    }
  
    async getById(id: number): Promise<Area | null> {
      const area = await prisma.prod_area.findUnique({ where: { id } });
      return area ? Area.fromObject(area) : null;
    }
  }