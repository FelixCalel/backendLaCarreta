import { ItemsResultClient } from '../../../config';
import { prisma } from '../../../data/postgres';
import { ItemsResponse } from '../../../domain/interfaces/iServices/iItems';

export class ItemsSapService {
  public async listItemsWS(
    args: { warehouses?: string | string[]; dbsap: string; ipsap: string },
    empresaId: number,
    userId: number
  ) {
    console.log('Iniciando la obtención de items desde WS con argumentos:', args);

    const empresa = await prisma.empresa.findUnique({ where: { id: empresaId } });
    if (!empresa) {
      throw new Error(`El empresaId ${empresaId} no existe en la tabla empresa.`);
    }

    const raw: any = await ItemsResultClient(args);
    
    if (raw && raw.error) {
      throw new Error(raw.error);
    }

    let records: ItemsResponse[];
    try {
      records = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!Array.isArray(records)) {
        throw new Error('Formato inesperado del WS: no es un array. Recibido: ' + JSON.stringify(raw));
      }
    } catch (e: any) {
      console.error('Respuesta cruda del WS:', raw);
      throw new Error(`No pude parsear la respuesta del WS: ${e?.message || e}`);
    }
    console.log('Datos recibidos de SAP para items:', records.length, 'items procesados');

    const requestedWarehouses = Array.isArray(args.warehouses)
      ? args.warehouses
      : typeof args.warehouses === 'string'
        ? args.warehouses.split(',').map(w => w.replace(/'/g, '').trim())
        : [];

    const mapped = records
      .filter(e => {
        if (requestedWarehouses.length === 0) return true;
        return requestedWarehouses.includes(e?.WhsCode);
      })
      .map((e) => ({
        codigo: e?.ItemCode ?? '',
        nombre: e?.ItemName ?? '',
        codigoAlmacen: e?.WhsCode ?? '',
        cantidadDisponible: Number(e?.OnHand ?? 0) || 0,
        congelado: e?.frozenFor === 'Y',
        estaActivo: e?.validFor === 'Y',
        itemInventario: e?.InvntItem === 'Y',
        empresaId,
      }));

    const existingProducts = await prisma.producto.findMany({
      where: { empresaId },
      select: {
        id: true,
        codigo: true,
        nombre: true,
        codigoAlmacen: true,
        cantidadDisponible: true,
        congelado: true,
        itemInventario: true,
        estaActivo: true,
      }
    });

    const existingMap = new Map(existingProducts.map((p) => [p.codigo, p]));

    const toUpsert: typeof mapped = [];
    for (const item of mapped) {
      const existing = existingMap.get(item.codigo);
      if (!existing) {
        toUpsert.push(item);
        continue;
      }

      const hayCambios =
        existing.nombre !== item.nombre ||
        existing.codigoAlmacen !== item.codigoAlmacen ||
        Number(existing.cantidadDisponible) !== item.cantidadDisponible ||
        existing.congelado !== item.congelado ||
        existing.itemInventario !== item.itemInventario ||
        existing.estaActivo !== item.estaActivo;

      if (hayCambios) {
        toUpsert.push(item);
      }
    }

    console.log(`De ${mapped.length} items, ${toUpsert.length} requieren actualización.`);

    const chunkSize = 500;
    for (let i = 0; i < toUpsert.length; i += chunkSize) {
      const chunk = toUpsert.slice(i, i + chunkSize);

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
              updatedBy: userId,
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
              createdBy: userId,
              updatedBy: userId,
            },
          })
        )
      );
    }

    return { total: mapped.length, procesados: toUpsert.length, empresaId };
  }

  public async getStockDisponible(
    args: { itemcode: string; dbsap: string; ipsap: string },
    empresaId: number,
    userId: number
  ) {
    console.log('Consultando stock SAP WS:', args);

    const empresa = await prisma.empresa.findUnique({ where: { id: empresaId } });
    if (!empresa) {
      throw new Error(`El empresaId ${empresaId} no existe en la tabla empresa.`);
    }

    const { StockDisponibleCAClient } = await import('../../../config');
    const records = await StockDisponibleCAClient({
      dbsap: args.dbsap,
      ipsap: args.ipsap,
      itemcode: args.itemcode
    });

    return records;
  }
}
