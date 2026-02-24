import { prisma } from "../../../data/postgres";
import { AsignacionAreaDataSource } from "../../../domain/datasources/produccion/asignarArea.datasource";
import { AsignacionArea } from "../../../domain/entities/produccion/asignarArea.entities";
import { CreateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/update-AsigArea.dto";
import { BulkAssignAreaDto } from "../../../domain/dtos/produccion/asignarArea/bulk-assign-area.dto";
import { BulkRemoveAreaDto } from "../../../domain/dtos/produccion/asignarArea/bulk-remove-area.dto";

export class AsignarAreaDatasourceImpl implements AsignacionAreaDataSource {
    async create(dto: CreateAsignacionAreaDto): Promise<AsignacionArea> {
        const existing = await prisma.prod_asignacion_area.findFirst({
            where: {
                id_area: dto.id_area,
                productoId: dto.productoId
            }
        });

        if (existing) {
            const reactivada = await prisma.prod_asignacion_area.update({
                where: { id: existing.id },
                data: {
                    state: true,
                    update_by: dto.create_by
                }
            });
            return AsignacionArea.fromObject(reactivada);
        }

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

    async bulkAssignByClassification(dto: BulkAssignAreaDto): Promise<number> {
        const { id_area, create_by, ...filters } = dto;

        const whereClause: any = { estaActivo: true };
        if (filters.empaque) whereClause.empaque = filters.empaque;
        if (filters.marca) whereClause.marca = filters.marca;
        if (filters.tipo) whereClause.tipo = filters.tipo;
        if (filters.grupo) whereClause.grupo = filters.grupo;
        if (filters.subgrupo) whereClause.subgrupo = filters.subgrupo;

        const productos = await prisma.producto.findMany({
            where: whereClause,
            select: { id: true }
        });

        const productoIds = productos.map(p => p.id);
        if (productoIds.length === 0) return 0;

        let itemsAssigned = 0;

        await prisma.$transaction(async (tx) => {
            // Remove from other areas
            await tx.prod_asignacion_area.updateMany({
                where: {
                    productoId: { in: productoIds },
                    id_area: { not: id_area },
                    state: true
                },
                data: {
                    state: false,
                    update_by: create_by
                }
            });

            const existingAssignments = await tx.prod_asignacion_area.findMany({
                where: {
                    id_area,
                    productoId: { in: productoIds }
                },
                select: { productoId: true, state: true }
            });

            // Items already in this area and active (we do nothing to them, and don't count them)
            const alreadyActiveIds = existingAssignments.filter(a => a.state).map(a => a.productoId);

            // Items in this area but inactive (we need to reactivate them)
            const inactiveIds = existingAssignments.filter(a => !a.state).map(a => a.productoId);

            // Items never in this area (we need to create them)
            const allExistingIds = existingAssignments.map(a => a.productoId);
            const newProductIds = productoIds.filter(id => !allExistingIds.includes(id));

            if (inactiveIds.length > 0) {
                await tx.prod_asignacion_area.updateMany({
                    where: {
                        id_area,
                        productoId: { in: inactiveIds }
                    },
                    data: {
                        state: true,
                        update_by: create_by
                    }
                });
                itemsAssigned += inactiveIds.length;
            }

            if (newProductIds.length > 0) {
                await tx.prod_asignacion_area.createMany({
                    data: newProductIds.map(productoId => ({
                        id_area,
                        productoId,
                        create_by,
                        state: true
                    }))
                });
                itemsAssigned += newProductIds.length;
            }
        });

        return itemsAssigned;
    }

    async bulkRemoveByClassification(dto: BulkRemoveAreaDto): Promise<number> {
        const { id_area, update_by, ...filters } = dto;

        const whereClause: any = { estaActivo: true };
        if (filters.empaque) whereClause.empaque = filters.empaque;
        if (filters.marca) whereClause.marca = filters.marca;
        if (filters.tipo) whereClause.tipo = filters.tipo;
        if (filters.grupo) whereClause.grupo = filters.grupo;
        if (filters.subgrupo) whereClause.subgrupo = filters.subgrupo;

        const productos = await prisma.producto.findMany({
            where: whereClause,
            select: { id: true }
        });

        const productoIds = productos.map(p => p.id);
        if (productoIds.length === 0) return 0;

        const result = await prisma.prod_asignacion_area.updateMany({
            where: {
                id_area,
                productoId: { in: productoIds },
                state: true
            },
            data: {
                state: false,
                update_by: update_by
            }
        });

        return result.count;
    }

}
