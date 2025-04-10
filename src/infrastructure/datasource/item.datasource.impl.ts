import { prisma } from '../../data/postgres';
import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { Item } from '../../domain/entities/items.entity';

export class ItemDataSourceImpl implements ItemDatasource {
    async getAll({ nombre, codigo }: { nombre?: string, codigo?: string } = {}): Promise<Item[]> {
        const condition: any = {
            marca: { in: ["La Carreta", "Nachito", "Producción"] },
            AND: [
                { empaque: { not: "" } },
                { empaque: { not: null } },
                { tipo: { not: "" } },
                { tipo: { not: null } }
            ]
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

        //console.log("Consulta a prisma.producto.findMany con condición:", condition);
        const itemsDB = await prisma.producto.findMany({ where: condition });
        //console.log("Items consultados:", itemsDB.length);
        return itemsDB.map(data => Item.fromObject(data));
    }
}
