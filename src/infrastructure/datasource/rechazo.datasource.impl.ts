
import { prisma } from '../../data/postgres';
import { RechazoDataSource } from '../../domain/datasources/rechazo.datasource';
import { Rechazo } from '../../domain/entities/rechazo.entity';

export class RechazoDataSourceImpl implements RechazoDataSource {

    async getAll(): Promise<Rechazo[]> {
        const rows = await prisma.rechazo.findMany({
            orderBy: { id: 'desc' },
        });
        return rows.map(Rechazo.fromObject);
    }

    async getById(id: number): Promise<Rechazo | null> {
        const row = await prisma.rechazo.findUnique({
            where: { id },
            include: { usuario: true },
        });
        return row ? Rechazo.fromObject(row) : null;
    }

    async create(data: any): Promise<Rechazo> {
        const created = await prisma.rechazo.create({ data });
        return Rechazo.fromObject(created);
    }

    async update(id: number, data: Record<string, any>): Promise<Rechazo> {
        const updated = await prisma.rechazo.update({
            where: { id },
            data,
        });
        return Rechazo.fromObject(updated);
    }
}
