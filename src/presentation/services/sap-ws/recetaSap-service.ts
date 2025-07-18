// import { prisma } from '../../../data/postgres';
// import { ItemsResultClient } from '../../../config';
// import { ItemsResponse } from '../../../domain/interfaces/iServices/iItems';
// import { PedidoRecetaDTO } from '../../../domain/dtos/receta/receta-dto';
// import { PedidoRecetaEntity } from '../../../domain/entities/receta.entity';

// export class PedidoRecetaService {

//     async obtenerRecetaDesdeSAP(params: {
//         pedidoProduccionId: number;
//         dbsap: string;
//         ipsap: string;
//     }) {

//         const { pedidoProduccionId, dbsap, ipsap } = params;
//         console.log('▶️  BODY recibido:', params);

//         const resultados: {
//             pedidoProduccionId: number;
//             status: 'SUCCESS' | 'ERROR';
//             sapResponse: unknown;
//         }[] = [];

//         try {
//             const pedido = await prisma.prod_pedido_produccion.findUnique({
//                 where: { id: pedidoProduccionId },
//                 include: {
//                     detallePedido: {
//                         include: { producto: { select: { codigo: true } } }
//                     }
//                 }
//             });


//             if (!pedido)
//                 throw new Error(`pedidoProduccionId ${pedidoProduccionId} no existe`);

//             const itemPadre = pedido.detallePedido.producto.codigo;

//             console.log('🌐 Llamando ItemsResultClient con →', {
//                 itemCode: itemPadre, dbsap, ipsap
//             });
//             const raw = await ItemsResultClient({ itemCode: itemPadre, dbsap, ipsap });
//             console.log('🌐 Respuesta cruda de SAP (truncada):', raw?.toString().slice(0, 200), '...');

//             resultados.push({
//                 pedidoProduccionId,
//                 status: 'SUCCESS',
//                 sapResponse: raw
//             });

//             const componentes: ItemsResponse[] = JSON.parse(raw);
//             console.log(`🔄 Componentes recibidos: ${componentes.length}`);

//             const recetas = componentes.map(c => {
//                 const [msg, dto] = PedidoRecetaDTO.create({
//                     item: c.ItemCode,
//                     descripcion: c.ItemName,
//                     cantidad_base: 1,
//                     cantidad_requerida: parseFloat(c.OnHand) || 0,
//                     //nombre_unidad: c.InvntryUom ?? 'unidad',
//                     Almacen: c.WhsCode,
//                 });
//                 if (msg !== 'SUCCESS' || !dto)
//                     throw new Error(`Validación receta SAP: ${msg}`);
//                 return PedidoRecetaEntity.fromObject({
//                     ...dto,
//                     pedido_produccionId: pedidoProduccionId
//                 });
//             });

//             const creados = await prisma.$transaction(
//                 recetas.map(r =>
//                     prisma.prod_pedido_receta.create({
//                         data: {
//                             item: r.item,
//                             id_almacen: r.Almacen,
//                             descripcion: r.descripcion,
//                             cantidad_base: r.cantidad_base,
//                             cantidad_requerida: r.cantidad_requerida,
//                             nombre_unidad: r.nombre_unidad,
//                             pedido_produccionid: pedidoProduccionId,
//                         }
//                     })
//                 )
//             );

//             console.log(`💾 Recetas insertadas: ${creados.length}`, creados.map(r => r.id));

//             resultados[resultados.length - 1].sapResponse = {
//                 itemPadre,
//                 componentes: componentes.length,
//                 recetasInsertadas: creados.map(r => r.id)
//             };

//             console.log('✅ FIN obtenerRecetaDesdeSAP');
//             return resultados;

//         } catch (error) {
//             console.error('❌ Error en obtenerRecetaDesdeSAP:', error);
//             resultados.push({
//                 pedidoProduccionId,
//                 status: 'ERROR',
//                 sapResponse: String(error)
//             });
//             throw error;
//         }
//     }
// }
