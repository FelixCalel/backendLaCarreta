import { consultaClientesAsync, listaCatalogoSap, crearOrdenVentaAdapter, CrearOrdenArgs, InsertOrdenFabricacionArgs, InsertOrdenFabricacionAdapter } from "../../../config/soapCliente.adapter";
import { prisma } from "../../../data/postgres";
import { ClientWS } from "../../../domain/entities/ws/sapClients";
import { WssService } from "../wss.service";

export interface ResultadoExport {
    pedidoId: number;
    status: "SUCCESS" | "ERROR";
    sapResponse?: any;
    message?: string;
    docEntry?: number | null;
    docNum?: number | null;
}
export class SapFunctionsService {
    public readonly clientes: ClientWS[] = [];

    parseDate = (dateString: string): Date => {
        const parts = dateString.split('/');
        if (parts.length === 3) {
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const year = parseInt(parts[2].split(' ')[0], 10);
            return new Date(year, month, day);
        }
        return new Date('1900-01-01');
    };

    public async listarClientes(args: object, empresaId: number, userId: number) {
        console.log("Iniciando la obtención de datos de clientes de SAP con argumentos:", args);
        try {
            const data = await consultaClientesAsync(args);
            const objects = JSON.parse(data);
            console.log("Datos recibidos de SAP para clientes:", objects.length);
            const mapClients = objects.map((e: ClientWS) => ({
                correlativo: e?.Correlativo || "",
                nit: e?.NIT || '',
                nombre: e?.Nombre || '',
                direccion: e?.Direccion_Fiscal || '',
                telefono: e?.Telefono || '',
                correo: e?.Correo || '',
                vendedorId: e?.Vendedor_id && typeof e.Vendedor_id === 'string' ? parseInt(e.Vendedor_id, 10) : e.Vendedor_id || 0,
                plazoCredito: e?.Plazo_Credito ? parseInt(e.Plazo_Credito, 10) : 0,
                listaPrecio: e?.Lista_Precio ? parseInt(e.Lista_Precio, 10) : 0,
                direccionEntrega: e?.Direccion_Entrega || '',
                estaActivo: e?.Inactivo === 'Y' ? 'N' : 'Y',
                codigoVendedor: e?.CodigoVendedor || '',
                nombreVendedor: e?.NombreVendedor || '',
                validTo: this.parseDate(e?.validTo || '1900-01-01'),
                empresaId: empresaId || 0,
                createdBy: userId,
                updatedBy: userId
            }));

            let creados = 0;
            let actualizados = 0;

            const existingDeudores = await prisma.deudor.findMany({
                where: { empresaId: empresaId || 0 },
            });

            const existingMap = new Map(existingDeudores.map(d => [d.correlativo, d]));

            const nuevos: typeof mapClients = [];
            const actualizaciones: typeof mapClients = [];
            const deudoresToUpdate: any[] = [];

            for (const deu of mapClients) {
                const existing = existingMap.get(deu.correlativo);

                if (!existing) {
                    nuevos.push(deu);
                } else {
                    const hayCambios =
                        existing.nit !== deu.nit ||
                        existing.nombre !== deu.nombre ||
                        existing.direccion !== deu.direccion ||
                        existing.telefono !== deu.telefono ||
                        existing.correo !== deu.correo ||
                        existing.vendedorId !== deu.vendedorId ||
                        existing.plazoCredito !== deu.plazoCredito ||
                        existing.listaPrecio !== deu.listaPrecio ||
                        existing.direccionEntrega !== deu.direccionEntrega ||
                        existing.estaActivo !== deu.estaActivo ||
                        existing.codigoVendedor !== deu.codigoVendedor ||
                        existing.nombreVendedor !== deu.nombreVendedor ||
                        (existing.validTo && deu.validTo ? existing.validTo.getTime() !== deu.validTo.getTime() : existing.validTo !== deu.validTo);

                    if (hayCambios) {
                        actualizaciones.push(deu);
                        deudoresToUpdate.push(existing);
                    }
                }
            }

            if (nuevos.length > 0) {
                await prisma.deudor.createMany({
                    data: nuevos,
                    skipDuplicates: true,
                });
                creados = nuevos.length;
            }

            if (actualizaciones.length > 0) {
                const chunkSize = 100;
                for (let i = 0; i < actualizaciones.length; i += chunkSize) {
                    const chunk = actualizaciones.slice(i, i + chunkSize);
                    await Promise.all(
                        chunk.map((deu: any) => {
                            const original = deudoresToUpdate.find(d => d.correlativo === deu.correlativo);
                            if (!original) return Promise.resolve();

                            return prisma.deudor.update({
                                where: { id: original.id },
                                data: {
                                    nit: deu.nit,
                                    nombre: deu.nombre,
                                    direccion: deu.direccion,
                                    telefono: deu.telefono,
                                    correo: deu.correo,
                                    vendedorId: deu.vendedorId,
                                    plazoCredito: deu.plazoCredito,
                                    listaPrecio: deu.listaPrecio,
                                    direccionEntrega: deu.direccionEntrega,
                                    estaActivo: deu.estaActivo,
                                    codigoVendedor: deu.codigoVendedor,
                                    nombreVendedor: deu.nombreVendedor,
                                    validTo: deu.validTo,
                                    updatedBy: userId
                                }
                            });
                        })
                    );
                }
                actualizados = actualizaciones.length;
            }

            console.log(`Proceso de sincronización finalizado: ${creados} creados, ${actualizados} actualizados.`);

            return objects;
        } catch (error) {
            console.error("Error al procesar clientes de SAP:", error);
            throw error;
        }
    }

    private extractDocIds(resp: unknown): { docNum?: number; docEntry?: number } {
        const out: { docNum?: number; docEntry?: number } = {};

        const tryNum = (v: unknown) =>
            typeof v === 'number' ? v : typeof v === 'string' ? parseInt(v, 10) : NaN;

        if (resp && typeof resp === 'object') {
            const o = resp as Record<string, unknown>;
            if (o.docNum !== undefined) {
                const n = tryNum(o.docNum); if (!Number.isNaN(n)) out.docNum = n;
            }
            if (o.docEntry !== undefined) {
                const n = tryNum(o.docEntry); if (!Number.isNaN(n)) out.docEntry = n;
            }
            return out;
        }

        if (typeof resp === 'string') {
            const s = resp.trim();

            try { return this.extractDocIds(JSON.parse(s)); } catch { }

            const mNum = s.match(/docnum["']?\s*[:=]\s*["']?(\d+)/i);
            const mEnt = s.match(/docentry["']?\s*[:=]\s*["']?(\d+)/i);
            if (mNum) out.docNum = parseInt(mNum[1], 10);
            if (mEnt) out.docEntry = parseInt(mEnt[1], 10);
            const xNum = s.match(/<DocNum>\s*(\d+)\s*<\/DocNum>/i);
            const xEnt = s.match(/<DocEntry>\s*(\d+)\s*<\/DocEntry>/i);
            if (xNum) out.docNum = parseInt(xNum[1], 10);
            if (xEnt) out.docEntry = parseInt(xEnt[1], 10);
        }

        return out;
    }

    async exportarPedidosPendientes(dbsap: string, ipsap: string, orderIds?: number[]): Promise<ResultadoExport[]> {
        const whereClause: any = { estadoId: 3 };
        if (orderIds && orderIds.length > 0) {
            whereClause.id = { in: orderIds };
        }

        const pedidos = await prisma.pedido.findMany({
            where: whereClause,
            include: {
                deudor: true,
                tienda: true,
                detallesPedido: {
                    where: {
                        cantidad: { gt: 0 },
                        producto: { is: { estaActivo: true } },
                    },
                    include: { producto: true }
                }
            }
        });

        const resultados: ResultadoExport[] = [];

        for (const pedido of pedidos) {
            if (pedido.detallesPedido.length === 0) {
                resultados.push({
                    pedidoId: pedido.id,
                    status: 'ERROR',
                    message: 'El pedido no tiene ítems con cantidad mayor a cero'
                });
                continue;
            }

            const lineas = pedido.detallesPedido.map(d => ({
                itemcode: d.producto.codigo,
                cantidad: d.cantidad,
                precio: Number(d.precio ?? 0)
            }));

            const args: CrearOrdenArgs = {
                dbsap,
                ipsap,
                moneda: 'QTZ',
                cardcode: pedido.deudor.correlativo,
                U_FacNom: pedido.deudor.nombre,
                U_SubCliente: pedido.tienda.nombre.toUpperCase(),
                nit: pedido.deudor.nit,
                fechaEntrega: (pedido.fechaOrdenDisplay || pedido.fechaOrden).toISOString().slice(0, 10),
                comentarios: pedido.comentarioDisplay?.trim() ?? '',
                detalles: JSON.stringify(lineas)
            };

            try {
                console.log('Enviando a SAP crear_orden_venta con args:', args);
                const resp = await crearOrdenVentaAdapter(args);
                let parsed: any = null;
                if (typeof resp === 'string') {
                    try { parsed = JSON.parse(resp); } catch { }
                }
                const okByPrefix = typeof resp === 'string' && resp.toUpperCase().startsWith('OK');
                const okByJson = parsed && /^(success|ok)$/i.test(String(parsed.status));
                const ok = okByPrefix || okByJson;
                const { docNum, docEntry } = parsed ?? this.extractDocIds(resp);
                const isSuccess = ok && typeof docNum === 'number' && typeof docEntry === 'number';

                let errorMessage = ok ? '' : (parsed?.message || `Respuesta de SAP no reconocida como exitosa: ${resp}`);
                if (!ok && typeof resp === 'string') {
                    const faultMatch = resp.match(/<faultstring>(.*?)<\/faultstring>/i);
                    if (faultMatch) errorMessage = faultMatch[1].replace('Server was unable to process request. ---> ', '');
                }

                if (isSuccess) {
                    console.log(`[SAP-SUCCESS] Pedido #${pedido.id} exportado. DocNum: ${docNum}, DocEntry: ${docEntry}`);
                    resultados.push({
                        pedidoId: pedido.id,
                        status: 'SUCCESS',
                        sapResponse: resp
                    });

                    await prisma.pedido.update({
                        where: { id: pedido.id },
                        data: {
                            estadoId: 5,
                            docNum,
                            docEntry,
                            comentario: pedido.comentario ?? null,
                            comentarioDisplay: pedido.comentarioDisplay ?? null,
                        }
                    });

                    try {
                        WssService.instance.sendMessage('on-order-status-changed', {
                            pedidoId: pedido.id,
                            estadoId: 5,
                            deudorId: pedido.deudorId,
                            tiendaId: pedido.tiendaId
                        });
                    } catch (error) {
                        console.error('Error emitting WSS event:', error);
                    }

                } else {
                    resultados.push({
                        pedidoId: pedido.id,
                        status: 'ERROR',
                        sapResponse: resp,
                        message: errorMessage
                    });

                    const displayUsers = await prisma.usuario.findMany({ where: { roleId: 3 } });
                    for (const user of displayUsers) {
                        const notif = await prisma.notificacion.create({
                            data: {
                                usuarioId: user.id,
                                pedidoId: pedido.id,
                                titulo: `Fallo exportación SAP - Pedido #${pedido.id}`,
                                mensaje: errorMessage,
                                tipo: 'WARNING',
                                data: { error: errorMessage, pedidoId: pedido.id }
                            }
                        });

                        WssService.instance.sendMessage('notification', {
                            id: notif.id,
                            usuarioId: user.id,
                            titulo: notif.titulo,
                            mensaje: notif.mensaje,
                            tipo: notif.tipo,
                            pedidoId: pedido.id,
                            creadoEl: notif.creadoEl,
                            data: notif.data
                        });
                    }
                }
            } catch (e: any) {
                resultados.push({
                    pedidoId: pedido.id,
                    status: 'ERROR',
                    message: e?.message ?? String(e)
                });
            }

        }
        return resultados;
    }

    public async exportarPedidoSAP(dbsap: string, ipsap: string): Promise<ResultadoExport[]> {
        const pedidos = await prisma.prod_pedido_produccion.findMany({
            where: { state: true },
            include: {
                detallePedido: {
                    include: {
                        producto: true,
                        pedido: {
                            include: {
                                deudor: true,
                                tienda: {
                                    include: {
                                        ciudad: {
                                            include: {
                                                pais: true,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });

        const resultados: ResultadoExport[] = [];

        for (const pedido of pedidos) {
            if (!Array.isArray(pedido.detallePedido) || pedido.detallePedido.length === 0) {
                resultados.push({
                    pedidoId: pedido.id,
                    status: 'ERROR',
                    message: 'El pedido no tiene detalles válidos',
                });
                continue;
            }

            const detallesFiltrados = pedido.detallePedido.filter(d =>
                d.procesoDetalle_Pedido?.some((p: { etapa_id: number; }) => p.etapa_id === 2)
            );

            if (detallesFiltrados.length === 0) {
                resultados.push({
                    pedidoId: pedido.id,
                    status: 'ERROR',
                    message: 'No hay detalles en etapa 2 para este pedido',
                });
                continue;
            }

            const lineas = detallesFiltrados.map((d) => ({
                itemcode: d.producto.codigo,
                cantidad: d.cantidad,
                precio: Number(d.precio ?? 0),
            }));

            const deudor = pedido.detallePedido[0]?.pedido?.deudor;
            const tienda = pedido.detallePedido[0]?.pedido?.tienda;

            const args: CrearOrdenArgs = {
                dbsap,
                ipsap,
                moneda: 'QTZ',
                cardcode: deudor?.correlativo ?? '',
                U_FacNom: deudor?.nombre ?? '',
                U_SubCliente: tienda?.nombre.toUpperCase() ?? '',
                nit: deudor?.nit ?? '',
                fechaEntrega: pedido.detallePedido[0]?.pedido?.fechaOrden.toISOString().slice(0, 10) ?? '',
                comentarios: pedido.detallePedido[0]?.pedido?.comentario?.trim() ?? '',
                detalles: JSON.stringify(lineas),
            };

            try {
                const resp = await crearOrdenVentaAdapter(args);
                let parsed: any = null;
                if (typeof resp === 'string') {
                    try { parsed = JSON.parse(resp); } catch { }
                }

                const okByPrefix = typeof resp === 'string' && resp.toUpperCase().startsWith('OK');
                const okByJson = parsed && /^(success|ok)$/i.test(String(parsed?.status || parsed?.Status || ''));
                const ok = okByPrefix || okByJson;

                let message = ok ? 'Orden enviada' : 'Error desde SAP';
                if (!ok) {
                    if (parsed?.message) {
                        message = parsed.message;
                    } else if (typeof resp === 'string') {
                        const faultMatch = resp.match(/<faultstring>(.*?)<\/faultstring>/i);
                        if (faultMatch) message = faultMatch[1].replace('Server was unable to process request. ---> ', '');
                    }
                }

                if (ok) {
                    console.log(`[SAP-SUCCESS] Pedido #${pedido.id} exportado (Pedido SAP).`);
                    WssService.instance.sendMessage('on-order-status-changed', {
                        pedidoId: pedido.id,
                        estadoId: 5,
                    });
                } else {
                    console.error(`[SAP-ERROR] Pedido #${pedido.id} falló: ${message}`);
                }

                resultados.push({
                    pedidoId: pedido.id,
                    status: ok ? 'SUCCESS' : 'ERROR',
                    sapResponse: resp,
                    message: message,
                });
            } catch (e: any) {
                resultados.push({
                    pedidoId: pedido.id,
                    status: 'ERROR',
                    message: e?.message ?? String(e),
                });
            }
        }

        return resultados;
    }

    public async listarCatalogoSap() {
        console.log("Iniciando la solicitud del catálogo de SAP...");
        try {
            const datos = await listaCatalogoSap();
            console.log("Datos del catálogo recibidos:", datos);
            return datos;
        } catch (error) {
            console.error("Error al listar el catálogo SAP:", error);
            throw error;
        }
    }

    public async exportarOrdenFabricacion(dbsap: string, ipsap: string, pedidoIds: number[], fecha: string, comentario: string): Promise<ResultadoExport[]> {
        const pedidos = await prisma.prod_pedido_produccion.findMany({
            where: { id: { in: pedidoIds } },
            include: {
                detallePedido: {
                    include: {
                        producto: true,
                    },
                },
                almacen: true,
                pedidoReceta: {
                    include: {
                        almacen: true,
                    }
                }
            },
        });

        const resultados: ResultadoExport[] = [];

        for (const pedido of pedidos) {
            try {
                if (!pedido.detallePedido?.producto?.codigo) {
                    throw new Error("El pedido no tiene un producto asignado (itemPadre)");
                }

                const lineas = pedido.pedidoReceta
                    .filter(r => r.state === true)
                    .map(r => ({
                        itemcode: r.item,
                        cantidad: Number(r.mpUtilizada || r.cantidad_real || r.cantidad_requerida || 0),
                        warehouse: r.almacen?.name || pedido.detallePedido.producto.codigoAlmacen || ''
                    }));

                let dateFormat = fecha;
                if (fecha.includes('/')) {
                    const parts = fecha.split('/');
                    if (parts.length === 3) dateFormat = `${parts[2]}-${parts[1]}-${parts[0]}`;
                }

                const warehousePadreVal = pedido.almacen?.name || pedido.detallePedido.producto.codigoAlmacen || '';

                const args: InsertOrdenFabricacionArgs = {
                    dbsap,
                    ipsap,
                    itemPadre: pedido.detallePedido.producto.codigo,
                    cantidadPlanificada: Number(pedido.mpUtilizada ?? pedido.cantidadUnidad ?? pedido.cantidad ?? 0),
                    warehousePadre: warehousePadreVal,
                    comentarios: comentario || '',
                    fechaContabilizacion: dateFormat,
                    detalles: JSON.stringify(lineas)
                };

                console.log('Enviando a SAP InsertOrdenFabricacion con args:', args);
                const resp = await InsertOrdenFabricacionAdapter(args);

                let parsed: any = null;
                if (typeof resp === 'string') {
                    try { parsed = JSON.parse(resp); } catch { }
                }
                const okByPrefix = typeof resp === 'string' && resp.toUpperCase().startsWith('OK');
                const okByJson = parsed && /^(success|ok)$/i.test(String(parsed?.status || parsed?.Status || ''));

                const { docNum, docEntry } = parsed ?? this.extractDocIds(resp);
                const okByDocIds = typeof docNum === 'number' && typeof docEntry === 'number';
                const ok = okByPrefix || okByJson || okByDocIds;

                let message = ok ? 'Orden enviada' : 'Error desde SAP';
                if (!ok) {
                    if (parsed?.message) {
                        message = parsed.message;
                    } else if (typeof resp === 'string') {
                        // Try to find specific error messages in raw string (e.g. from SOAP Fault)
                        const faultMatch = resp.match(/<faultstring>(.*?)<\/faultstring>/i);
                        if (faultMatch) {
                            message = faultMatch[1].replace('Server was unable to process request. ---> ', '');
                        } else if (resp.includes('Error al crear')) {
                            message = resp;
                        }
                    }
                }

                if (ok) {
                    console.log(`[SAP-SUCCESS] Pedido #${pedido.id} exportado. DocNum: ${docNum}, DocEntry: ${docEntry}`);
                    await prisma.prod_pedido_produccion.update({
                        where: { id: pedido.id },
                        data: {
                            estadoSAP: true,
                            fecha_orden_sap: new Date(dateFormat),
                            comentario_sap: comentario,
                            docNum: typeof docNum === 'number' ? docNum : null,
                            docEntry: typeof docEntry === 'number' ? docEntry : null,
                        }
                    });

                    // Advance to Stage 4 (Finalizado) so it appears in history
                    try {
                        const lineaTiempoDS = new (require('../../../infrastructure/datasource/produccion/lineaTiempoDetalle.datasource.impl').LineaTiempoDetalleDataSourceImpl)();
                        const updatedBy = (pedido as any).update_by || (pedido as any).create_by || 1;
                        await lineaTiempoDS.avanzarEtapaDetalle(pedido.id_detallePedido, updatedBy, "Exportado a SAP exitosamente");
                    } catch (etapaErr) {
                        console.error(`Error advancing pedido #${pedido.id} to stage 4:`, etapaErr);
                    }
                } else {
                    console.error(`[SAP-ERROR] Pedido #${pedido.id} falló: ${message}`);
                }

                resultados.push({
                    pedidoId: pedido.id,
                    status: ok ? 'SUCCESS' : 'ERROR',
                    sapResponse: resp,
                    message: message,
                    docEntry: typeof docEntry === 'number' ? docEntry : null,
                    docNum: typeof docNum === 'number' ? docNum : null
                });
            } catch (e: any) {
                resultados.push({
                    pedidoId: pedido.id,
                    status: 'ERROR',
                    message: e?.message ?? String(e),
                });
            }
        }
        return resultados;
    }
}
