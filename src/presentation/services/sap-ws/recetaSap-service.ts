import { prisma } from '../../../data/postgres';
import { CAListaMaterialesClient } from '../../../config/soapCliente.adapter';
import { Prisma } from '@prisma/client';

interface Args {
    dbsap: string;
    ipsap: string;
    warehouses?: string | string[];
    empresaId?: number;
}

export class PedidoRecetaService {

    async importarTodasLasRecetasDesdeSAP({ dbsap, ipsap, warehouses, empresaId }: Args, userId: number) {
        const ws = await CAListaMaterialesClient({ dbsap, ipsap, warehouses });
        if (!Array.isArray(ws)) throw ws.error;

        const mapProd = new Map(
            (await prisma.producto.findMany({ select: { id: true, codigo: true } }))
                .map(p => [p.codigo, p.id]),
        );
        const mapAlm = new Map(
            (await prisma.prod_almacen.findMany({ select: { id: true, name: true } }))
                .map(a => [a.name, a.id]),
        );


        const lote: any[] = [];
        const errores: string[] = [];

        for (const r of ws) {
            if (r.Code === r.code) continue;

            const padreId = mapProd.get(r.Code);
            const hijoCod = r.code;
            const hijoDesc = r.ItemName ?? null;
            const hijoIdAlm = mapAlm.get(r.Warehouse);

            if (!padreId) { errores.push(`Padre "${r.Code}" sin match`); continue; }
            if (!hijoIdAlm) { errores.push(`Almacén "${r.Warehouse}" sin match`); continue; }
            if (!hijoCod) { errores.push(`Fila sin código componente`); continue; }

            lote.push({
                item: hijoCod,
                descripcion: hijoDesc,
                cantidad_requerida: Number(r.Quantity),
                nombre_unidad: r.Unit || 'Unidad',
                id_almacen: hijoIdAlm,
                productos_id: padreId,
            });
        }

        const existingRecipes = await prisma.prod_receta.findMany({
            select: {
                id: true,
                item: true,
                id_almacen: true,
                productos_id: true,
                descripcion: true,
                cantidad_requerida: true,
                nombre_unidad: true,
            }
        });
        const existingMap = new Map(
            existingRecipes.map(r => [`${r.item}-${r.id_almacen}-${r.productos_id}`, r]),
        );

        const toUpsert: typeof lote = [];
        for (const item of lote) {
            const key = `${item.item}-${item.id_almacen}-${item.productos_id}`;
            const existing = existingMap.get(key);

            if (!existing) {
                toUpsert.push(item);
                continue;
            }

            const hayCambios =
                existing.descripcion !== item.descripcion ||
                Number(existing.cantidad_requerida) !== item.cantidad_requerida ||
                existing.nombre_unidad !== item.nombre_unidad;

            if (hayCambios) {
                toUpsert.push(item);
            }
        }

        console.log(`De ${lote.length} líneas de receta, ${toUpsert.length} requieren actualización.`);

        let procesados = 0;
        const chunkSize = 200;
        for (let i = 0; i < toUpsert.length; i += chunkSize) {
            const chunk = toUpsert.slice(i, i + chunkSize);
            await Promise.all(
                chunk.map(item =>
                    prisma.prod_receta.upsert({
                        where: {
                            item_id_almacen_productos_id: {
                                item: item.item,
                                id_almacen: item.id_almacen,
                                productos_id: item.productos_id,
                            }
                        },
                        update: {
                            descripcion: item.descripcion,
                            cantidad_requerida: item.cantidad_requerida,
                            nombre_unidad: item.nombre_unidad,
                            update_by: userId,
                        },
                        create: {
                            item: item.item,
                            descripcion: item.descripcion,
                            cantidad_base: 1,
                            cantidad_requerida: item.cantidad_requerida,
                            nombre_unidad: item.nombre_unidad,
                            id_almacen: item.id_almacen,
                            productos_id: item.productos_id,
                            create_by: userId,
                            update_by: userId,
                        }
                    })
                )
            );
            procesados += chunk.length;
        }

        if (empresaId) {
            await prisma.empresa.update({
                where: { id: empresaId },
                data: {
                    ultimaSincronizacionRecetas: new Date()
                }
            });
        }

        return {
            filasWS: ws.length,
            registrosProcesados: procesados,
            errores,
        };
    }

}
