import { prisma } from '../../data/postgres';
import { MuestreoDataSource } from '../../domain/datasources/muestreo.datasource';
import { Muestreo } from '../../domain/entities/muestreo.entity';

export class MuestreoDataSourceImpl implements MuestreoDataSource {

    async getAll(filters?: { produccionId?: number; qaId?: number }): Promise<Muestreo[]> {
        const where: any = {};

        if (filters?.qaId !== undefined) where.qaId = Number(filters.qaId);

        if (filters?.produccionId !== undefined) {
            where.qa_pedido = { some: { pedidoProduccionId: Number(filters.produccionId) } };
        }

        const rows = await prisma.muestreo.findMany({
            where,
            orderBy: { id: 'desc' },
            include: {
                qa_pedido: { select: { id: true, loteId: true, pedidoProduccionId: true } },
            },
        });
        return rows.map(Muestreo.fromObject);
    }

    async getById(id: number): Promise<Muestreo | null> {
        const row = await prisma.muestreo.findUnique({
            where: { id },
            include: {
                qa_pedido: { select: { id: true, loteId: true, pedidoProduccionId: true } },
            },
        });
        return row ? Muestreo.fromObject(row) : null;
    }

    async create(data: any): Promise<Muestreo> {
        const created = await prisma.muestreo.create({ data });
        return Muestreo.fromObject(created);
    }

    async update(id: number, data: Record<string, any>): Promise<Muestreo> {
        const updated = await prisma.muestreo.update({
            where: { id },
            data,
        });
        return Muestreo.fromObject(updated);
    }
}
