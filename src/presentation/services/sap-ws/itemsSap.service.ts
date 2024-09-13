import { ItemsResultClient } from '../../../config';
import { prisma } from '../../../data/postgres';
import { ItemsResponse } from '../../../domain/interfaces/iServices/iItems';

export class ItemsSapService {
  public readonly items = [];

  public async listItemsWS(args: object) {
    console.log("Iniciando la obtención de la lista de items desde WS con argumentos:", args);

    try {
      const data = await ItemsResultClient(args);
      const objects = JSON.parse(data);
      console.log("Datos recibidos de SAP para items:", objects.length, "items procesados");

      // Mapeamos los objetos a los campos definidos en tu modelo Prisma
      const mapItems = objects.map((e: ItemsResponse) => ({
        codigo: e?.ItemCode || "",                    // Coincide con "codigo" en Prisma
        nombre: e?.ItemName || "",                    // Coincide con "nombre" en Prisma
        codigoAlmacen: e?.WhsCode || "",              // Coincide con "codigoAlmacen" en Prisma
        cantidadDisponible: parseInt(e?.OnHand) || 0, // Coincide con "cantidadDisponible" en Prisma
        congelado: e?.frozenFor === 'Y',              // Coincide con "congelado" en Prisma
        estaActivo: e?.validFor === 'Y',              // Coincide con "estaActivo" en Prisma
        itemInventario: e?.InvntItem === 'Y',         // Coincide con "itemInventario" en Prisma
      }));

      if (mapItems.length > 0) {
        await prisma.producto.createMany({
          data: mapItems,
          skipDuplicates: true,
        });
        console.log("Items insertados/actualizados exitosamente:", mapItems.length);
      } else {
        console.log("No se encontraron items para procesar.");
      }

      return objects;
    } catch (error) {
      console.error("Error al procesar items desde SAP:", error);
      throw error;
    }
  }
}
