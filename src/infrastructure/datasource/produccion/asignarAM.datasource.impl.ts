import { prisma } from "../../../data/postgres";
import { AsignarAMDataSource } from "../../../domain/datasources/produccion/asignarAM.datasource";
import { AsignarAreaMesa } from "../../../domain/entities/produccion/asignarAreaMesa.entities";
import { CreateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/update-AM.dto";


export class AsignarAMDatasourceImpl implements AsignarAMDataSource {
    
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
        const nuevaAsignacion = await prisma.prod_asignacion_area_mesa.create({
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
        return AsignarAreaMesa.fromObject(nuevaAsignacion);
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
            state: true
          }
        });
        return count > 0;
    }

}    
