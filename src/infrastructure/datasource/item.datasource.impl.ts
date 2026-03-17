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

    async getActivosByDeudor(
        deudorId: number,
        { search = "", page = 1, pageSize = 100 }: { search?: string; page?: number; pageSize?: number } = {}
    ): Promise<{
        items: Array<{ id: number; nombre: string; codigo: string; cantidadDisponible: number }>;
        totalItems: number;
    }> {
        const whereCondition: any = {
            estaActivo: true,
            deudores: {
                some: {
                    deudorId,
                    estado: true,
                },
            },
        };

        const searchTerm = String(search || "").trim();
        if (searchTerm) {
            whereCondition.OR = [
                { nombre: { contains: searchTerm, mode: "insensitive" } },
                { codigo: { contains: searchTerm, mode: "insensitive" } },
            ];
        }

        const [itemsDB, totalItems] = await Promise.all([
            prisma.producto.findMany({
                where: whereCondition,
                select: {
                    id: true,
                    nombre: true,
                    codigo: true,
                    cantidadDisponible: true,
                },
                orderBy: { nombre: "asc" },
                skip: (page - 1) * pageSize,
                take: pageSize,
            }),
            prisma.producto.count({ where: whereCondition }),
        ]);

        return {
            items: itemsDB,
            totalItems,
        };
    }

    async getClassificaciones(): Promise<{
        empaques: string[];
        marcas: string[];
        tipos: string[];
        grupos: string[];
        subgrupos: string[];
    }> {
        const [empaques, marcas, tipos, grupos, subgrupos] = await Promise.all([
            prisma.producto.findMany({ select: { empaque: true }, distinct: ['empaque'], where: { empaque: { not: "" } } }),
            prisma.producto.findMany({ select: { marca: true }, distinct: ['marca'], where: { marca: { not: "" } } }),
            prisma.producto.findMany({ select: { tipo: true }, distinct: ['tipo'], where: { tipo: { not: "" } } }),
            prisma.producto.findMany({ select: { grupo: true }, distinct: ['grupo'], where: { grupo: { not: "" } } }),
            prisma.producto.findMany({ select: { subgrupo: true }, distinct: ['subgrupo'], where: { subgrupo: { not: "" } } }),
        ]);

        return {
            empaques: empaques.map(i => i.empaque!).sort(),
            marcas: marcas.map(i => i.marca!).sort(),
            tipos: tipos.map(i => i.tipo!).sort(),
            grupos: grupos.map(i => i.grupo!).sort(),
            subgrupos: subgrupos.map(i => i.subgrupo!).sort(),
        };
    }

}
