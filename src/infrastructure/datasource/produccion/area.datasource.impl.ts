import { prisma } from "../../../data/postgres";
import { Prisma } from "@prisma/client";
import { AreaDataSource } from "../../../domain/datasources/produccion/area.datasource";
import { Area } from "../../../domain/entities/produccion/area.entities";
import { CreateAreaDto } from "../../../domain/dtos/produccion/area/create-area.dto";
import { UpdateAreaDto } from "../../../domain/dtos/produccion/area/update-area.dto";


export class AreaDatasourceImpl implements AreaDataSource {

  private esErrorDeSecuenciaEnAreas(error: unknown): boolean {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return false;
    if (error.code !== "P2002") return false;

    const target = Array.isArray(error.meta?.target)
      ? error.meta.target.map(String)
      : [];

    return target.includes("id");
  }

  private async sincronizarSecuenciaAreas() {
    await prisma.$executeRaw`
      SELECT setval(
        pg_get_serial_sequence('produccion.areas', 'id'),
        COALESCE((SELECT MAX(id) FROM produccion.areas), 0) + 1,
        false
      );
    `;
  }

  async create(dto: CreateAreaDto): Promise<Area> {
    const data = {
      nombre: dto.nombre,
      encargado_id: dto.encargado,
      create_at: dto.create_at,
      update_at: dto.update_at,
      create_by: dto.create_by,
      update_by: dto.update_by,
      state: dto.state
    };

    let newArea;

    try {
      newArea = await prisma.prod_area.create({ data });
    } catch (error) {
      if (this.esErrorDeSecuenciaEnAreas(error)) {
        await this.sincronizarSecuenciaAreas();
        newArea = await prisma.prod_area.create({ data });
      } else {
        throw error;
      }
    }

    return Area.fromObject(newArea);
  }

  async update(id: number, dto: UpdateAreaDto): Promise<Area> {
    const updatedArea = await prisma.prod_area.update({
      where: { id },
      data: {
        ...(dto.nombre !== undefined && { nombre: dto.nombre }),
        ...(dto.encargado !== undefined && { encargado_id: dto.encargado }),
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
      {
        where: { state: true },
        orderBy: { id: 'asc' }
      }
    );
    return areas.map(Area.fromObject);
  }

  async getById(id: number): Promise<Area | null> {
    const area = await prisma.prod_area.findUnique({ where: { id } });
    return area ? Area.fromObject(area) : null;
  }
}