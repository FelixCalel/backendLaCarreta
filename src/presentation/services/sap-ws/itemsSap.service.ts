import { ItemsResultClient } from '../../../config';
import { prisma } from '../../../data/postgres';
import { ItemsResponse } from '../../../domain/interfaces/iServices/iItems';

export class ItemsSapService {
  public async listItemsWS(
    args: { warehouses?: string | string[]; dbsap: string; ipsap: string },
    empresaId: number
  ) {
    console.log('Iniciando la obtención de items desde WS con argumentos:', args);

    const empresa = await prisma.empresa.findUnique({ where: { id: empresaId } });
    if (!empresa) {
      throw new Error(`El empresaId ${empresaId} no existe en la tabla empresa.`);
    }

    const raw = await ItemsResultClient(args);
    let records: ItemsResponse[];
    try {
      records = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!Array.isArray(records)) {
        throw new Error('Formato inesperado del WS: no es un array');
      }
    } catch (e: any) {
      console.error('Respuesta cruda del WS:', raw);
      throw new Error(`No pude parsear la respuesta del WS: ${e?.message || e}`);
    }
    console.log('Datos recibidos de SAP para items:', records.length, 'items procesados');

    const mapped = records.map((e) => ({
      codigo: e?.ItemCode ?? '',
      nombre: e?.ItemName ?? '',
      codigoAlmacen: e?.WhsCode ?? '',
      cantidadDisponible: Number(e?.OnHand ?? 0) || 0,
      congelado: e?.frozenFor === 'Y',
      estaActivo: e?.validFor === 'Y',
      itemInventario: e?.InvntItem === 'Y',
      empresaId,
    }));

    const chunkSize = 500;
    for (let i = 0; i < mapped.length; i += chunkSize) {
      const chunk = mapped.slice(i, i + chunkSize);

      await prisma.$transaction(
        chunk.map((item) =>
          prisma.producto.upsert({
            where: {
              codigo_empresaId: {
                codigo: item.codigo,
                empresaId: item.empresaId,
              },
            },
            update: {
              nombre: item.nombre,
              codigoAlmacen: item.codigoAlmacen,
              cantidadDisponible: item.cantidadDisponible,
              congelado: item.congelado,
              itemInventario: item.itemInventario,
              estaActivo: item.estaActivo,
            },
            create: {
              nombre: item.nombre,
              codigo: item.codigo,
              codigoAlmacen: item.codigoAlmacen,
              cantidadDisponible: item.cantidadDisponible,
              congelado: item.congelado,
              itemInventario: item.itemInventario,
              estaActivo: item.estaActivo,
              empresaId: item.empresaId,
            },
          })
        )
      );
    }

    return { total: mapped.length, empresaId };
  }
}

