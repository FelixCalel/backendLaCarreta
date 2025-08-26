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
    async getAll({ nombre, codigo }: { nombre?: string; codigo?: string; page?: number; pageSize?: number } = {}): Promise<Item[]> {
        const condition: any = {};

        if (nombre || codigo) {
            condition.OR = [];
            if (nombre) {
                condition.OR.push({
                    nombre: {
                        contains: nombre,
                        mode: 'insensitive'
                    }
                });
            }
            if (codigo) {
                condition.OR.push({
                    codigo: {
                        contains: codigo,
                        mode: 'insensitive'
                    }
                });
            }
        }

        const itemsDB = await prisma.producto.findMany({
            where: condition,
            orderBy: { id: 'asc' },
            include: {
                deudor: {
                    select: {
                        correlativo: true,
                        nombre: true,
                    }
                },
            },
        });

        return itemsDB.map(data => Item.fromObject(data));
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

    async updateDeudor(id: number, deuId: number | null): Promise<Item> {
        // Verificar si el id es válido
        if (!id) {
            throw new Error("El id del producto es necesario para la actualización");
        }

        try {
            const updatedProduct = await prisma.producto.update({
                where: {
                    id: id, // Asegúrate de que el id se pase correctamente
                },
                data: {
                    deuId: deuId, // Aquí actualizas el campo deudor
                },
                include: {
                    deudor: true, // Incluye la relación con el deudor
                },
            });
            return Item.fromObject(updatedProduct); // Devuelve el producto actualizado
        } catch (error) {
            throw new Error(`Error al actualizar el producto: ${error}`);
        }
    }

}
