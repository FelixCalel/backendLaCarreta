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

      const mapItems = objects.map((e: ItemsResponse) => ({
        code: e?.ItemCode || "",
        name: e?.ItemName || "",
        whsCode: e?.OnHand || "",
        onHand: parseInt(e?.OnHand) || 0,
        frozenFor: e?.frozenFor === 'Y',
        isActive: e?.validFor === 'Y',
        invntItem: e?.InvntItem === 'Y'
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
      throw error;  // Mantener la propagación del error para manejo externo.
    }
  }
}
