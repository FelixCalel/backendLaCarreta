import { PrismaClient } from "@prisma/client";
import { PedidoPDataSource } from "../../../domain/datasources/produccion/pedidoP.datasource";
import { PedidoProduccion } from "../../../domain/entities/produccion/pedidoP.entities";
const prisma = new PrismaClient();

export class PedidoPDataSourceImpl implements PedidoPDataSource {
    // Obtener todos los pedidos de producción
    async getAll(): Promise<PedidoProduccion[]> {
        try {
            const pedidos = await prisma.prod_pedido_produccion.findMany();
            return pedidos.map((pedido) => PedidoProduccion.fromObject(pedido));
        } catch (error) {
            console.error("Error al encontrar pedidos de producción: ", error);
            return [];
        }
    }

    // Obtener un pedido de producción por su ID
    async getById(pedidoId: number): Promise<PedidoProduccion | null> {
        try {
            const pedido = await prisma.prod_pedido_produccion.findUnique({
                where: { id: pedidoId },
            });
            return pedido ? PedidoProduccion.fromObject(pedido) : null;
        } catch (error) {
            console.error("Error al encontrar pedido de producción por ID: ", error);
            return null;
        }
    }

    // Actualizar un pedido de producción
    async update(id: number, data: Partial<PedidoProduccion>): Promise<PedidoProduccion> {
        try {
            const updatedPedido = await prisma.prod_pedido_produccion.update({
                where: { id },
                data,
            });
            return PedidoProduccion.fromObject(updatedPedido);
        } catch (error) {
            console.error("Error al actualizar el pedido de producción: ", error);
            throw error;
        }
    }

    // Método para obtener los detalles de un pedido y verificar si están en producción
    async getDetallesYProduccion(pedidoId: number): Promise<any[]> {
        try {
            // Obtener los detalles del pedido desde la tabla `detalle_orden`
            const detalles = await prisma.detalleOrden.findMany({
                where: { pedidoId },
                select: {
                    id: true,
                    productoId: true,
                    cantidad: true,
                }
            });

            // Buscar si esos detalles están en la tabla `prod_pedido_produccion`
            const detallesEnProduccion = await prisma.prod_pedido_produccion.findMany({
                where: {
                    id_detallePedido: { in: detalles.map((d) => d.id) },
                    state: true // Solo productos activos en producción
                },
                select: {
                    id_detallePedido: true,
                    id: true,
                    cantidad: true,
                    state: true
                }
            });

            // Devolver los detalles del pedido junto con la información de producción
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
