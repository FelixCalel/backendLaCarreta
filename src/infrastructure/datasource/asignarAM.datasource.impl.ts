import { prisma } from "../../data/postgres";
import { AsignarAMDataSource } from "../../domain/datasources/asignarAM.datasource";
import { AsignarAreaMesa } from "../../domain/entities/asignarAreaMesa.entities";
import { CreateAsignarAMDto } from "../../domain/dtos/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../domain/dtos/asignarAreaMesa/update-AM.dto";


export class AsignarAMDatasourceImpl implements AsignarAMDataSource {
    async create(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa> {
        const newAsignarAM = await prisma.prod_asignacion_area_mesa.create({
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

        return AsignarAreaMesa.fromObject(newAsignarAM);
    }

    async update(id: number, dto: UpdateAsignarAMDto): Promise<AsignarAreaMesa> {
        const updatedAsignarAM = await prisma.prod_asignacion_area_mesa.update({
            where: { id },
            data: {
                ...(dto.id_area !== undefined && { id_area: dto.id_area }),
                ...(dto.id_mesa !== undefined && { id_mesa: dto.id_mesa }),
                ...(dto.comentario !== undefined && { comentario: dto.comentario }),
                ...(dto.create_at !== undefined && { create_at: dto.create_at }),
                ...(dto.update_at !== undefined && { update_at: dto.update_at }),
                ...(dto.create_by !== undefined && { create_by: dto.create_by }),
                ...(dto.update_by !== undefined && { update_by: dto.update_by }),
                ...(dto.state !== undefined && { state: dto.state })
            }
        });

        return AsignarAreaMesa.fromObject(updatedAsignarAM);
    }

    async getAll(): Promise<AsignarAreaMesa[]> {
        const asignaciones = await prisma.prod_asignacion_area_mesa.findMany();
        return asignaciones.map(AsignarAreaMesa.fromObject);
    }

    async getById(id: number): Promise<AsignarAreaMesa | null> {
        const asignacion = await prisma.prod_asignacion_area_mesa.findUnique({ where: { id } });
        return asignacion ? AsignarAreaMesa.fromObject(asignacion) : null;
    }
}
