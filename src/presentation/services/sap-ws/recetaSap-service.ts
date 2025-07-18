import { prisma } from '../../../data/postgres';
import { CAListaMaterialesClient } from '../../../config/soapCliente.adapter';
import { CreateProdRecetaDTO } from '../../../domain/dtos/receta/prodReceta-dto';
import { Prisma } from '@prisma/client';

interface Args {
    //pedidoProduccionId: number;
    dbsap: string;
    ipsap: string;
    warehouses?: string | string[];
}

export class PedidoRecetaService {

    //     async obtenerRecetaDesdeSAP(a: Args) {
    //         const { pedidoProduccionId, warehouses, dbsap, ipsap } = a;

    //         const pedido = await prisma.prod_pedido_produccion.findUnique({
    //             where: { id: pedidoProduccionId },
    //             select: { detallePedido: { select: { producto: { select: { codigo: true } } } } },
    //         });
    //         if (!pedido) throw new Error(`Pedido ${pedidoProduccionId} no existe`);
    //         const itemPadre = pedido.detallePedido.producto.codigo;

    //         const ws = await CAListaMaterialesClient({ parentCode: itemPadre, dbsap, ipsap, warehouses });
    //         if (!Array.isArray(ws)) throw ws.error;

    //         const componentes = ws.filter(r => r.Code === itemPadre);
    //         if (!componentes.length) throw new Error(`El WS devolvió 0 componentes del padre ${itemPadre}`);

    //         const datosDTO: PedidoRecetaDTO[] = [];
    //         for (const c of componentes) {
    //             const almacenId = await this.toAlmacenId(c.Warehouse);
    //             const [msg, dto] = PedidoRecetaDTO.create({
    //                 item: c.code,
    //                 descripcion: c.ItemName,
    //                 cantidad_base: 1,
    //                 cantidad_requerida: Number(c.Quantity),
    //                 nombre_unidad: 'Unidad',
    //                 idAlmacen: almacenId,
    //             });
    //             if (msg !== 'SUCCESS' || !dto) throw new Error(msg);
    //             datosDTO.push(dto);
    //         }
    //         const { count } = await prisma.prod_pedido_receta.createMany({
    //             data: datosDTO.map(d => ({
    //                 item: d.item,
    //                 descripcion: d.descripcion,
    //                 cantidad_base: d.cantidad_base,
    //                 cantidad_requerida: d.cantidad_requerida,
    //                 nombre_unidad: d.nombre_unidad,
    //                 id_almacen: d.idAlmacen,
    //                 pedido_produccionid: pedidoProduccionId,
    //             })),
    //             skipDuplicates: true,
    //         });
    //         return {
    //             pedidoProduccionId,
    //             itemPadre,
    //             componentes_en_WS: componentes.length,
    //         };
    //     }

    //     private async toAlmacenId(code: string): Promise<number> {
    //         const rec = await prisma.prod_almacen.findFirst({ where: { name: code } });
    //         if (!rec) throw new Error(`Almacén ${code} no existe en prod_almacen`);
    //         return rec.id;
    //     };


    // private async toAlmacenId(code: string): Promise<number> {
    //     const rec = await prisma.prod_almacen.findFirst({ where: { name: code } });
    //     if (!rec) throw new Error(`Almacén "${code}" no existe en prod_almacen`);
    //     return rec.id;
    // }


    // async importarTodasLasRecetasDesdeSAP(
    //     { dbsap, ipsap, warehouses }: Args,
    // ) {

    //     /* --------------------------------------------------------------------
    //      * 1️⃣  LLAMADA ÚNICA AL WEBSERVICE
    //      * ------------------------------------------------------------------ */
    //     const ws = await CAListaMaterialesClient({
    //         parentCode: '',          //  ←  '' ó '*' para “traer todo”
    //         dbsap,
    //         ipsap,
    //         warehouses,               // "'CA-0300','CA-0100', …"
    //     });
    //     if (!Array.isArray(ws)) throw ws.error;          // si viene { error }

    //     /* --------------------------------------------------------------------
    //      * 2️⃣  CARGAR CATÁLOGOS LOCALES EN MEMORIA
    //      * ------------------------------------------------------------------ */
    //     const mapProd = new Map(
    //         (await prisma.producto.findMany({ select: { id: true, codigo: true } }))
    //             .map(p => [p.codigo, p.id]),
    //     );

    //     const mapAlm = new Map(
    //         (await prisma.prod_almacen.findMany({ select: { id: true, name: true } }))
    //             .map(a => [a.name, a.id]),
    //     );

    //     /* --------------------------------------------------------------------
    //      * 3️⃣  CONSTRUIR EL LOTE GLOBAL
    //      * ------------------------------------------------------------------ */
    //     const lote: Prisma.prod_recetaCreateManyInput[] = [];
    //     const errores: string[] = [];

    //     for (const r of ws) {
    //         //  r.Code  : código padre
    //         //  r.code  : código componente
    //         if (r.Code === r.code) continue;               // descartar fila cabecera

    //         const hijoId = mapProd.get(r.code);
    //         const almId = mapAlm.get(r.Warehouse);

    //         if (!hijoId) { errores.push(`Componente ${r.code} sin match`); continue; }
    //         if (!almId) { errores.push(`Almacén ${r.Warehouse} sin match`); continue; }

    //         lote.push({
    //             item: r.code,
    //             descripcion: r.ItemName ?? null,
    //             cantidad_base: 1,
    //             cantidad_requerida: Number(r.Quantity),
    //             nombre_unidad: r.Unit || 'Unidad',
    //             id_almacen: almId,
    //             productos_id: hijoId,
    //             create_by: 0,
    //         });
    //     }

    //     /* --------------------------------------------------------------------
    //      * 4️⃣  INSERTAR EN BLOQUES (EVITA LÍMITE DE createMany = 10 000 FILAS)
    //      * ------------------------------------------------------------------ */
    //     let registrosInsertados = 0;
    //     for (let i = 0; i < lote.length; i += 1000) {
    //         const { count } = await prisma.prod_receta.createMany({
    //             data: lote.slice(i, i + 1000),
    //             skipDuplicates: true,
    //         });
    //         registrosInsertados += count;
    //     }

    //     /* --------------------------------------------------------------------
    //      * 5️⃣  DEVOLVER RESUMEN
    //      * ------------------------------------------------------------------ */
    //     return {
    //         filasWS: ws.length,
    //         registrosInsertados,
    //         errores,
    //     };
    // }

}
