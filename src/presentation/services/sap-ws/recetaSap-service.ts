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
            select: { item: true, id_almacen: true, productos_id: true }
        });
        const setExistentes = new Set(
            existentes.map(r => `${r.item}|${r.id_almacen}|${r.productos_id}`)
        );

        const lote: Prisma.prod_recetaCreateManyInput[] = [];
        const errores: string[] = [];

        for (const r of ws) {
            if (r.Code === r.code) continue;

            const hijoId = mapProd.get(r.code);
            const almId = mapAlm.get(r.Warehouse);
            if (!hijoId) { errores.push(`Componente ${r.code} sin match`); continue; }
            if (!almId) { errores.push(`Almacén ${r.Warehouse} sin match`); continue; }

            const key = `${r.code}|${almId}|${hijoId}`;
            if (setExistentes.has(key)) continue;

            lote.push({
                item: r.code,
                descripcion: r.ItemName ?? null,
                cantidad_base: 1,
                cantidad_requerida: Number(r.Quantity),
                nombre_unidad: r.Unit || 'Unidad',
                id_almacen: almId,
                productos_id: hijoId,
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
