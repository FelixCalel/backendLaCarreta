import { prisma } from '../../../data/postgres';
import { CAListaMaterialesClient } from '../../../config/soapCliente.adapter';
import { Prisma } from '@prisma/client';

interface Args {
    dbsap: string;
    ipsap: string;
    warehouses?: string | string[];
}

export class PedidoRecetaService {

    async importarTodasLasRecetasDesdeSAP({ dbsap, ipsap, warehouses }: Args) {
        const ws = await CAListaMaterialesClient({ parentCode: '', dbsap, ipsap, warehouses });
        if (!Array.isArray(ws)) throw ws.error;

        const mapProd = new Map(
            (await prisma.producto.findMany({ select: { id: true, codigo: true } }))
                .map(p => [p.codigo, p.id]),
        );
        const mapAlm = new Map(
            (await prisma.prod_almacen.findMany({ select: { id: true, name: true } }))
                .map(a => [a.name, a.id]),
        );

        const existentes = await prisma.prod_receta.findMany({
            select: { productos_id: true, item: true, id_almacen: true },
        });
        const setExistentes = new Set(
            existentes.map(r => `${r.productos_id}|${r.item}|${r.id_almacen}`)
        );

        const lote: Prisma.prod_recetaCreateManyInput[] = [];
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

            const key = `${padreId}|${hijoCod}|${hijoIdAlm}`;
            if (setExistentes.has(key)) continue;

            lote.push({
                item: hijoCod,
                descripcion: hijoDesc,
                cantidad_base: 1,
                cantidad_requerida: Number(r.Quantity),
                nombre_unidad: r.Unit || 'Unidad',
                id_almacen: hijoIdAlm,
                productos_id: padreId,
                create_by: 0,
            });
        }

        let insertados = 0;
        for (let i = 0; i < lote.length; i += 1000) {
            const { count } = await prisma.prod_receta.createMany({
                data: lote.slice(i, i + 1000),
                skipDuplicates: true,
            });
            insertados += count;
        }

        return {
            filasWS: ws.length,
            registrosInsertados: insertados,
            errores,
        };
    }

}
