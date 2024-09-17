import { prisma } from '../../data/postgres';
import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { Item } from '../../domain/entities/items.entity';
import { CustomError } from "../../domain/errors";

export class ItemDataSourceImpl implements ItemDatasource {
    // Obtener todos los items con filtros opcionales (activos, inactivos, nombre o código)
    async getAll({ estaActivo, nombre, codigo }: { estaActivo?: string, nombre?: string, codigo?: string } = {}): Promise<Item[]> {
        let condition: any = {};

        if (estaActivo) {
            condition.estaActivo = estaActivo;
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
