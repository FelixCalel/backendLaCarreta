import { Prisma, PrismaClient } from "@prisma/client";
import { PedidoPDataSource } from "../../../domain/datasources/produccion/pedidoP.datasource";
import { PedidoProduccion } from "../../../domain/entities/produccion/pedidoP.entities";
const prisma = new PrismaClient();

export interface PedidoAgrupado {
    pedidoId: number;
    tienda: string;
    pais: string;
    deudorCodigo: string;
    deudorNombre: string;
    items: PedidoProduccion[];
}

export class PedidoPDataSourceImpl implements PedidoPDataSource {
    async getAll(): Promise<PedidoProduccion[]> {
        const registros = await prisma.prod_pedido_produccion.findMany({
            include: {
                detallePedido: {
                    include: {
                        producto: { select: { codigo: true, nombre: true, codigoAlmacen: true } },
                        pedido: {
                            include: {
                                tienda: {
                                    include: {
                                        ciudad: {
                                            include: {
                                                pais: { select: { nombre: true } },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        procesoDetalle_Pedido: {
                            orderBy: { id: 'desc' },
                            take: 1,
                            select: { etapa: { select: { id: true, nombre: true } } },
                        },
                    },
                },
                unidadMedida: true,
                asignacionArea: true,
                almacen: true,
            },
        });

        return registros.map((r) => {
            const dp = r.detallePedido;
            const prod = dp.producto;
            const etapaActual = r.detallePedido.procesoDetalle_Pedido[0]?.etapa;
            const ped = dp.pedido;
            const tienda = ped.tienda;
            const pais = tienda.ciudad.pais;
            return PedidoProduccion.fromObject({
                ...r,
                id_almacen: r.id_almacen ?? r.almacen?.id ?? null,
                itemCode: prod.codigo,
                productoNombre: prod.nombre,
                codigoAlmacen: prod.codigoAlmacen,
                tienda: tienda.nombre,
                pais: pais.nombre,
                unidadMedida: r.unidadMedida.unidad,
                etapaId: etapaActual?.id ?? 1,
                etapaNombre: etapaActual?.nombre ?? 'Orden Pedido',
                almacen: r.almacen ? { id: r.almacen.id, name: r.almacen.name } : null
            });
        });
    }


    async getAllGroupedByPedido(etapaId?: number, completed?: boolean, user?: any): Promise<PedidoAgrupado[]> {
        const whereClause: Prisma.prod_pedido_produccionWhereInput = {};

        if (etapaId !== undefined) {
            whereClause.detallePedido = {
                procesoDetalle_Pedido: {
                    some: {
                        etapa_id: etapaId,
                        estado: true
                    }
                }
            };
        }

        if (completed !== undefined) {
            whereClause.completo = completed;
        }

        if (user) {
            whereClause.asignacionArea = {
                state: true,
                area: {
                    encargado_id: user.id,
                    state: true
                }
            };
        }

        const registros = await prisma.prod_pedido_produccion.findMany({
            where: whereClause,
            include: {
                detallePedido: {
                    include: {
                        producto: { select: { codigo: true, nombre: true, codigoAlmacen: true } },
                        pedido: {
                            include: {
                                deudor: {
                                    select: { correlativo: true, nombre: true }
                                },
                                tienda: {
                                    include: {
                                        ciudad: {
                                            include: {
                                                pais: { select: { nombre: true } },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        procesoDetalle_Pedido: {
                            orderBy: { id: 'desc' },
                            take: 1,
                            select: { etapa: { select: { id: true, nombre: true } } },
                        },
                    },
                },
                unidadMedida: true,
                asignacionArea: true,
                almacen: true,
                rechazo: true,
            },
        });

        const mapa: Record<number, PedidoAgrupado> = {};


        for (const r of registros) {
            const ped = r.detallePedido.pedido;
            const pedidoId = ped.id;
            const tiendaName = ped.tienda?.nombre ?? "";
            const paisName = ped.tienda?.ciudad?.pais?.nombre ?? "";
            const deudorCodigo = ped.deudor?.correlativo ?? "";
            const deudorNombre = ped.deudor?.nombre ?? "";

            if (!mapa[pedidoId]) {
                mapa[pedidoId] = {
                    pedidoId,
                    tienda: tiendaName,
                    pais: paisName,
                    deudorCodigo,
                    deudorNombre,
                    items: [],
                };
            }

            const dp = r.detallePedido;
            const prod = dp.producto;
            const etapaActual = r.detallePedido.procesoDetalle_Pedido[0]?.etapa;
            const entidad = PedidoProduccion.fromObject({
                ...r,
                itemCode: prod.codigo,
                productoNombre: prod.nombre,
                codigoAlmacen: prod.codigoAlmacen,
                tienda: tiendaName,
                pais: paisName,
                deudorCodigo,
                deudorNombre,
                unidadMedida: r.unidadMedida.unidad,
                etapaId: etapaActual?.id ?? 1,
                etapaNombre: etapaActual?.nombre ?? 'Orden Pedido',
                cantidadRechazada: r.rechazo?.cantidadRechazada || 0,
            });

            mapa[pedidoId].items.push(entidad);
        }

        return Object.values(mapa);
    }


    async getById(pedidoId: number): Promise<PedidoProduccion | null> {
        try {
            const r = await prisma.prod_pedido_produccion.findUnique({
                where: { id: pedidoId },
                include: {
                    detallePedido: {
                        include: {
                            producto: { select: { codigo: true, nombre: true, codigoAlmacen: true } },
                            pedido: {
                                include: {
                                    tienda: {
                                        include: {
                                            ciudad: {
                                                include: {
                                                    pais: { select: { nombre: true } }
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            procesoDetalle_Pedido: {
                                orderBy: { id: 'desc' },
                                take: 1,
                                select: { etapa: { select: { id: true, nombre: true } } },
                            },
                        }
                    },
                    unidadMedida: true,
                    asignacionArea: true,
                    almacen: true,
                }
            });

            if (!r) return null;

            const dp = r.detallePedido;
            const prod = dp.producto;
            const etapaActual = r.detallePedido.procesoDetalle_Pedido[0]?.etapa;
            const tienda = dp.pedido.tienda;
            const pais = tienda.ciudad.pais;

            return PedidoProduccion.fromObject({
                ...r,
                id_asigArea: r.id_asigArea,
                id_unidadMedida: r.id_unidadMedida,
                create_by: r.create_by,
                id_detallePedido: r.id_detallePedido,
                itemCode: prod.codigo,
                productoNombre: prod.nombre,
                codigoAlmacen: prod.codigoAlmacen,
                tienda: tienda.nombre,
                pais: pais.nombre,
                unidadMedida: r.unidadMedida.unidad,
                etapaId: etapaActual?.id ?? 1,
                etapaNombre: etapaActual?.nombre ?? 'Orden Pedido',
                id_almacen: r.id_almacen ?? r.almacen?.id ?? null,
                almacen: r.almacen ? { id: r.almacen.id, name: r.almacen.name } : null
            });

        } catch (error) {
            console.error("Error al encontrar pedido de producción por ID: ", error);
            return null;
        }
    }

    async update(
        id: number,
        cambios: Partial<PedidoProduccion>
    ): Promise<PedidoProduccion> {
        const data: Record<string, any> = {};
        Object.entries(cambios).forEach(([key, value]) => {
            if (value !== undefined) {
                data[key] = value;
            }
        });

        await prisma.prod_pedido_produccion.update({
            where: { id },
            data,
        });

        const updatedWithAlmacen = await prisma.prod_pedido_produccion.findUnique({
            where: { id },
            include: { almacen: true },
        });

        return PedidoProduccion.fromObject({
            ...updatedWithAlmacen,
            almacen: updatedWithAlmacen?.almacen
                ? { id: updatedWithAlmacen.almacen.id, name: updatedWithAlmacen.almacen.name }
                : undefined,
        });
    }

    async updateMany(ids: number[], cambios: Partial<PedidoProduccion>): Promise<void> {
        const data: Record<string, any> = {};
        Object.entries(cambios).forEach(([key, value]) => {
            if (value !== undefined) {
                data[key] = value;
            }
        });

        await prisma.prod_pedido_produccion.updateMany({
            where: { id: { in: ids } },
            data,
        });
    }

    async getDetallesYProduccion(pedidoId: number): Promise<any[]> {
        try {
            const detalles = await prisma.detalleOrden.findMany({
                where: { pedidoId },
                select: {
                    id: true,
                    productoId: true,
                    cantidad: true,
                }
            });

            const detallesEnProduccion = await prisma.prod_pedido_produccion.findMany({
                where: {
                    id_detallePedido: { in: detalles.map(d => d.id) },
                    state: true
                },
                select: {
                    id_detallePedido: true,
                    id: true,
                    cantidad: true,
                    state: true
                }
            });

            return detalles.map(d => {
                const prod = detallesEnProduccion.find(p => p.id_detallePedido === d.id);
                return {
                    detalleId: d.id,
                    productoId: d.productoId,
                    cantidad: d.cantidad,
                    enProduccion: !!prod,
                    prod_pedido_produccion_id: prod ? prod.id : null,
                };
            });
        } catch (error) {
            console.error("Error al obtener los detalles de pedido y verificar la producción: ", error);
            throw new Error("Error al obtener los detalles del pedido y verificar la producción.");
        }
    }

    async findRechazoByPedidoId(pedidoId: number): Promise<any | null> {
        const pedidoProduccion = await prisma.prod_pedido_produccion.findUnique({
            where: { id: pedidoId },
            select: { rechazoId: true }
        });

        if (!pedidoProduccion || !pedidoProduccion.rechazoId) {
            return null;
        }

        return prisma.rechazo.findUnique({
            where: { id: pedidoProduccion.rechazoId }
        });
    }
}