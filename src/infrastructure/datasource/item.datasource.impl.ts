import { prisma } from '../../data/postgres';
import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { Item } from '../../domain/entities/items.entity';

export class ItemDatasourceImpl implements ItemDatasource {

    //     async getAll({ nombre, codigo, page = 1, pageSize = 10 }: { nombre?: string; codigo?: string; page?: number; pageSize?: number } = {}): Promise<Item[]> {
    //     const condition: any = {
    //         //marca: { in: ["La Carreta", "Nachito", "Producción"] },
    //         //AND: [
    //         // { empaque: { not: "" } },
    //         //  { empaque: { not: null } },
    //         // { tipo: { not: "" } },
    //         // { tipo: { not: null } }
    //         //]
    //     };

    //     if (nombre || codigo) {
    //         condition.OR = [];
    //         if (nombre) {
    //             condition.OR.push({
    //                 nombre: {
    //                     contains: nombre,
    //                     mode: 'insensitive'
    //                 }
    //             });
    //         }
    //         if (codigo) {
    //             condition.OR.push({
    //                 codigo: {
    //                     contains: codigo,
    //                     mode: 'insensitive'
    //                 }
    //             });
    //         }
    //     }

    //     const itemsDB = await prisma.producto.findMany({
    //         where: condition,
    //         orderBy: { id: 'asc' },
    //     });
    //     return itemsDB.map(data => Item.fromObject(data));
    // }
    async getAll({ nombre, codigo, page = 1, pageSize = 10 }: { nombre?: string; codigo?: string; page?: number; pageSize?: number } = {}): Promise<{ items: Item[]; totalItems: number }> {
        const condition: any = {};
        if (nombre || codigo) {
            condition.OR = [];
            if (nombre) condition.OR.push({ nombre: { contains: nombre, mode: 'insensitive' } });
            if (codigo) condition.OR.push({ codigo: { contains: codigo, mode: 'insensitive' } });
        }

        const [itemsDB, totalItems] = await Promise.all([
            prisma.producto.findMany({
                where: condition,
                orderBy: { id: 'asc' },
                skip: (page - 1) * pageSize,
                take: pageSize,
                include: {
                    deudores: {
                        include: { deudor: { select: { id: true, correlativo: true, nombre: true } } }
                    },
                },
            }),
            prisma.producto.count({ where: condition }),
        ]);

        return {
            items: itemsDB.map(data => Item.fromObject(data)),
            totalItems
        };
    }



    async updateStatus(id: number, estaActivo: boolean): Promise<Item> {
        if (!id || isNaN(id)) {
            throw new Error("El id no es válido");
        }
        const product = await prisma.producto.findUnique({
            where: { id },
        });

        if (!product) {
            throw new Error(`Producto con id ${id} no encontrado.`);
        }
        const updatedProduct = await prisma.producto.update({
            where: { id },
            data: { estaActivo },
        });

        return Item.fromObject(updatedProduct);
    }

    async setDeudores(productoId: number, deudorIds: number[]): Promise<Item> {
        await prisma.$transaction([
            prisma.productoDeudor.deleteMany({ where: { productoId, NOT: { deudorId: { in: deudorIds } } } }),
            prisma.productoDeudor.createMany({
                data: deudorIds.map(deudorId => ({ productoId, deudorId })),
                skipDuplicates: true,
            }),
        ]);

        const item = await prisma.producto.findUnique({
            where: { id: productoId },
            include: { deudores: { include: { deudor: { select: { id: true, correlativo: true, nombre: true } } } } }
        });
        if (!item) throw new Error('Producto no encontrado');
        return Item.fromObject(item as any);
    }

    async addDeudores(productoId: number, deudorIds: number[]): Promise<Item> {
        await prisma.productoDeudor.createMany({
            data: deudorIds.map(deudorId => ({ productoId, deudorId })),
            skipDuplicates: true,
        });
        const item = await prisma.producto.findUnique({
            where: { id: productoId },
            include: { deudores: { include: { deudor: { select: { id: true, correlativo: true, nombre: true } } } } }
        });
        if (!item) throw new Error('Producto no encontrado');
        return Item.fromObject(item as any);
    }

    async removeDeudores(productoId: number, deudorIds: number[]): Promise<Item> {
        await prisma.productoDeudor.deleteMany({ where: { productoId, deudorId: { in: deudorIds } } });
        const item = await prisma.producto.findUnique({
            where: { id: productoId },
            include: { deudores: { include: { deudor: { select: { id: true, correlativo: true, nombre: true } } } } }
        });
        if (!item) throw new Error('Producto no encontrado');
        return Item.fromObject(item as any);
    }

}
