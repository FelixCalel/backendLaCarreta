import { prisma } from '../../data/postgres';
import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { Item } from '../../domain/entities/items.entity';

export class ItemDataSourceImpl implements ItemDatasource {
    async getAll({ nombre, codigo }: { nombre?: string, codigo?: string } = {}): Promise<Item[]> {
        const condition: any = {
            estaActivo: true // Siempre filtrar por items activos
        };

        if (nombre || codigo) {
            condition.$or = [{ nombre: { contains: nombre, mode: 'insensitive' } }, { codigo: { contains: codigo, mode: 'insensitive' } }];
        }
        if (nombre) {
            condition.nombre = {
                contains: nombre,
                mode: 'insensitive'
            };
        }
        if (codigo) {
            condition.codigo = {
                contains: codigo,
                mode: 'insensitive'
            };
        }

        const itemsDB = await prisma.producto.findMany({ where: condition });
        return itemsDB.map(data => Item.fromObject(data));
    }
}
