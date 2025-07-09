import { Prisma, PrismaClient } from "@prisma/client";
import { PedidoPDataSource } from "../../../domain/datasources/produccion/pedidoP.datasource";
import { PedidoProduccion } from "../../../domain/entities/produccion/pedidoP.entities";
const prisma = new PrismaClient();

export interface PedidoAgrupado {
    pedidoId: number;
    tienda: string;
    pais: string;
    items: PedidoProduccion[];
}

export class PedidoPDataSourceImpl implements PedidoPDataSource {
    async getAll(): Promise<PedidoProduccion[]> {
        const registros = await prisma.prod_pedido_produccion.findMany({
            include: {
                detallePedido: {
                    include: {
                        producto: { select: { codigo: true, nombre: true } },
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
                    },
                },
                unidadMedida: true,
                asignacionArea: true,
            },
        });

        return registros.map((r) => {
            const dp = r.detallePedido;
            const prod = dp.producto;
            const ped = dp.pedido;
            const tienda = ped.tienda;
            const pais = tienda.ciudad.pais;
            return PedidoProduccion.fromObject({
                ...r,
                itemCode: prod.codigo,
                productoNombre: prod.nombre,
                tienda: tienda.nombre,
                pais: pais.nombre,
                unidadMedida: r.unidadMedida.unidad,
            });
        });
    }


    async getAllGroupedByPedido(): Promise<PedidoAgrupado[]> {
        // 1) Traemos los registros planos (con relaciones)
        const registros = await prisma.prod_pedido_produccion.findMany({
            include: {
                detallePedido: {
                    include: {
                        producto: { select: { codigo: true, nombre: true } },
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
                    },
                },
                unidadMedida: true,
                asignacionArea: true,
            },
        });

        // 2) Agrupamos usando un mapa en memoria
        const mapa: Record<number, PedidoAgrupado> = {};

        for (const r of registros) {
            const ped = r.detallePedido.pedido;
            const pedidoId = ped.id;
            const tiendaName = ped.tienda?.nombre ?? "";
            const paisName = ped.tienda?.ciudad?.pais?.nombre ?? "";

            if (!mapa[pedidoId]) {
                mapa[pedidoId] = {
                    pedidoId,
                    tienda: tiendaName,
                    pais: paisName,
                    items: [],
                };
            }

            // Convertimos el r a tu entidad de dominio
            const dp = r.detallePedido;
            const prod = dp.producto;
            const entidad = PedidoProduccion.fromObject({
                ...r,
                itemCode: prod.codigo,
                productoNombre: prod.nombre,
                tienda: tiendaName,
                pais: paisName,
                unidadMedida: r.unidadMedida.unidad,
            });

            mapa[pedidoId].items.push(entidad);
        }

        // 3) Devolvemos el array de agrupados
        return Object.values(mapa);
    }


    async getById(pedidoId: number): Promise<PedidoProduccion | null> {
        try {
            const r = await prisma.prod_pedido_produccion.findUnique({
                where: { id: pedidoId },
                include: {
                    detallePedido: {
                        include: {
                            producto: { select: { codigo: true, nombre: true } },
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
                            }
                        }
                    },
                    unidadMedida: true,
                    asignacionArea: true,
                }
            });

            if (!r) return null;

            const dp = r.detallePedido;
            const prod = dp.producto;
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
                tienda: tienda.nombre,
                pais: pais.nombre,
                unidadMedida: r.unidadMedida.unidad,
            });

        } catch (error) {
            console.error("Error al encontrar pedido de producción por ID: ", error);
            return null;
        }
    }

    async update(
        id: number,
        cambios: Partial<{
            cantidadUnidad: number;
            completo: boolean;
            despacho: number;
            faltante: number;
            mpUtilizada: number;
            mpSobrante: number;
            rechazo: number;
            basura: number;
            trazabilidad_Prod: string;
            trazabilidad_Dig: string;
        }>
    ): Promise<PedidoProduccion> {
        const data: Record<string, any> = {};
        Object.entries(cambios).forEach(([key, value]) => {
            if (value !== undefined) {
                data[key] = value;
            }
        });

        const updated = await prisma.prod_pedido_produccion.update({
            where: { id },
            data,
        });

        return PedidoProduccion.fromObject(updated);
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
}
