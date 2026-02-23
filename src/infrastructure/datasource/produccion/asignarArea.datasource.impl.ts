import { prisma } from "../../../data/postgres";
import { AsignacionAreaDataSource } from "../../../domain/datasources/produccion/asignarArea.datasource";
import { AsignacionArea } from "../../../domain/entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/update-AsigArea.dto";

export class AsignarAreaDatasourceImpl implements AsignacionAreaDataSource {
    async create(dto: CreateAsignacionAreaDto): Promise<AsignacionArea> {
        const nuevaAsignacion = await prisma.prod_asignacion_area.create({
            data: {
                id_area: dto.id_area,
                productoId: dto.productoId,
                create_at: dto.create_at,
                update_at: dto.update_at,
                create_by: dto.create_by,
                update_by: dto.update_by,
                state: dto.state
            }
        });
        return AsignacionArea.fromObject(nuevaAsignacion);
    }

    async update(id: number, dto: UpdateAsignacionAreaDto): Promise<AsignacionArea> {
        const asignacionActualizada = await prisma.prod_asignacion_area.update({
            where: { id },
            data: {
                ...(dto.productoId !== undefined && { productoId: dto.productoId }),
                ...(dto.id_area !== undefined && { id_area: dto.id_area }),
                ...(dto.create_at !== undefined && { create_at: dto.create_at }),
                ...(dto.update_at !== undefined && { update_at: dto.update_at }),
                ...(dto.create_by !== undefined && { create_by: dto.create_by }),
                ...(dto.update_by !== undefined && { update_by: dto.update_by }),
                ...(dto.state !== undefined && { state: dto.state })
            }
        });
        return AsignacionArea.fromObject(asignacionActualizada);
    }

    async getAllByAreaId(id_area: number): Promise<AsignacionArea[]> {
        const asignaciones = await prisma.prod_asignacion_area.findMany({
            where: { id_area, state: true },
            include: { producto: true }
        });
        return asignaciones.map(AsignacionArea.fromObject);
    }

    async existsAsignacionActiva(productoId: number): Promise<boolean> {
        const asignacion = await prisma.prod_asignacion_area.findFirst({
            where: {
                productoId,
                state: true
            }
        });
        return !!asignacion;
    }

}