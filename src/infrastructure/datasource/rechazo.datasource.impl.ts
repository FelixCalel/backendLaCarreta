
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
        });
        return row ? Rechazo.fromObject(row) : null;
    }

    async create(data: any): Promise<Rechazo> {
        const { id_pedidoProd, ...rest } = data;

        const created = await prisma.$transaction(async (tx) => {
            const rechazo = await tx.rechazo.create({
                data: rest
            });

            await tx.prod_pedido_produccion.update({
                where: { id: id_pedidoProd },
                data: { rechazoId: rechazo.id }
            });

            return rechazo;
        });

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
