import { prisma } from '../../data/postgres';
import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { Item } from '../../domain/entities/items.entity';


export class ItemDataSourceImpl implements ItemDatasource {
    // Actualiza la firma para que acepte filtros y paginación
    async getAll({ nombre, codigo, page = 1, pageSize = 10 }: { nombre?: string; codigo?: string; page?: number; pageSize?: number } = {}): Promise<Item[]> {
        const condition: any = {
            //marca: { in: ["La Carreta", "Nachito", "Producción"] },
            //AND: [
            // { empaque: { not: "" } },
            //  { empaque: { not: null } },
            // { tipo: { not: "" } },
            // { tipo: { not: null } }
            //]
        };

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
        });
        return itemsDB.map(data => Item.fromObject(data));
    }
}
