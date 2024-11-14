import { ItemsResultClient } from '../../../config';
import { prisma } from '../../../data/postgres';
import { ItemsResponse } from '../../../domain/interfaces/iServices/iItems';

export class ItemsSapService {
  public readonly items = [];

  public async listItemsWS(args: object, empresaId: number) {
    console.log("Iniciando la obtención de la lista de items desde WS con argumentos:", args);

    try {
      // Verifica si el empresaId existe
      const empresaExiste = await prisma.empresa.findUnique({
        where: {
          id: empresaId,
        },
      });

      if (!empresaExiste) {
        throw new Error(`El empresaId ${empresaId} no existe en la tabla empresa.`);
      }

      const data = await ItemsResultClient(args);
      console.log("Datos brutos recibidos:", data);
      const objects = JSON.parse(data);
      console.log("Datos recibidos de SAP para items:", objects.length, "items procesados");

      const mapItems = objects.map((e: ItemsResponse) => ({
        codigo: e?.ItemCode || "",                   
        nombre: e?.ItemName || "",                    
        codigoAlmacen: e?.WhsCode || "",              
        cantidadDisponible: parseInt(e?.OnHand) || 0, 
        congelado: e?.frozenFor === 'Y',              
        estaActivo: e?.validFor === 'Y',              
        itemInventario: e?.InvntItem === 'Y',         
        empresaId: empresaId || 0,
      }));

      for (const item of mapItems) {
        const itemExistente = await prisma.producto.findFirst({
          where: {
            codigo: item.codigo,
            empresaId: item.empresaId,
          },
        });

        if (!itemExistente) {
          await prisma.producto.create({
            data: item,
          });
          console.log(`Item creado con código: ${item.codigo} y empresaId: ${item.empresaId}`);
        } else {
          console.log(`El item con código: ${item.codigo} ya existe para la empresaId: ${item.empresaId}, no se crea un duplicado.`);
        }
      }

      return mapItems;
    } catch (error) {
      console.error("Error al procesar items desde SAP:", error);
      throw error;
    }
  }
}
