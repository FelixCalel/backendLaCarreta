import { prisma } from "../../../data/postgres";
import { AsignarAMDataSource } from "../../../domain/datasources/produccion/asignarAM.datasource";
import { AsignarAreaMesa } from "../../../domain/entities/produccion/asignarAreaMesa.entities";
import { CreateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/update-AM.dto";


export class AsignarAMDatasourceImpl implements AsignarAMDataSource {

  private async sincronizarSecuencia() {
    await prisma.$executeRaw`
      SELECT setval(
        pg_get_serial_sequence('produccion.asignaciones_areas_mesas', 'id'),
        COALESCE((SELECT MAX(id) FROM produccion.asignaciones_areas_mesas), 0) + 1,
        false
      );
    `;
  }

  async getAllByAreaId(id_area: number): Promise<AsignarAreaMesa[]> {
    const asignaciones = await prisma.prod_asignacion_area_mesa.findMany({
      where: {
        id_area,
        state: true
      }
    });
    return asignaciones.map(AsignarAreaMesa.fromObject);
  }

  async create(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa> {
    const doCreate = () => prisma.prod_asignacion_area_mesa.create({
      data: {
        id_area: dto.id_area,
        id_mesa: dto.id_mesa,
        comentario: dto.comentario,
        create_at: dto.create_at,
        update_at: dto.update_at,
        create_by: dto.create_by,
        update_by: dto.update_by,
        state: dto.state
      }
    });

    try {
      const nuevaAsignacion = await doCreate();
      return AsignarAreaMesa.fromObject(nuevaAsignacion);
    } catch (error: any) {
      if (error?.code === 'P2002' && error?.meta?.target?.includes('id')) {
        await this.sincronizarSecuencia();
        const nuevaAsignacion = await doCreate();
        return AsignarAreaMesa.fromObject(nuevaAsignacion);
      }
      throw error;
    }
  }

  async update(id: number, dto: UpdateAsignarAMDto): Promise<AsignarAreaMesa> {
    const actualizada = await prisma.prod_asignacion_area_mesa.update({
      where: { id },
      data: {
        comentario: dto.comentario,
        update_at: dto.update_at ?? new Date(),
        update_by: dto.update_by,
        state: dto.state
      }
    });
    return AsignarAreaMesa.fromObject(actualizada);
  }

  async desasignar(id: number, update_by: number): Promise<AsignarAreaMesa> {
    const result = await prisma.prod_asignacion_area_mesa.update({
      where: { id },
      data: {
        state: false,
        update_by,
        update_at: new Date()
      }
    });
    return AsignarAreaMesa.fromObject(result);
  }

  async existsMesaAsignada(id_mesa: number): Promise<boolean> {
    const count = await prisma.prod_asignacion_area_mesa.count({
      where: {
        id_mesa,
        state: true,
        area: {
          state: true
        }
      }
    });
    return count > 0;
  }

}    
