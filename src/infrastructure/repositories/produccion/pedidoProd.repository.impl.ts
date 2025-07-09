import { PrismaClient } from "@prisma/client";
import { PedidoPRespository } from "../../../domain/repositories/produccion/pedidoP.repository";
import { PedidoProduccion } from "../../../domain/entities/produccion/pedidoP.entities";
import { PedidoAgrupado, PedidoPDataSourceImpl } from "../../datasource/produccion/pedidoProd.datasource.impl";

const prisma = new PrismaClient();

export class PedidoPRepositoryImpl implements PedidoPRespository {
  constructor(private readonly dataSource: PedidoPDataSourceImpl) { }

  // Métodos existentes...
  async getAll(): Promise<PedidoProduccion[]> {
    try {
      const pedidos = await this.dataSource.getAll();
      return pedidos.map(p => PedidoProduccion.fromObject(p));
    } catch (error) {
      console.error("Error al obtener pedidos de producción:", error);
      throw new Error("Error en el repositorio al obtener pedidos.");
    }
  }

  async getAllGroupedByPedido(): Promise<PedidoAgrupado[]> {
    // Delegamos la agrupación al data source
    const agrupados = await this.dataSource.getAllGroupedByPedido();
    // Opcionalmente, podrías volver a mapear cada item con fromObject si fuera necesario:
    return agrupados.map(g => ({
      pedidoId: g.pedidoId,
      tienda: g.tienda,
      pais: g.pais,
      items: g.items.map(i => PedidoProduccion.fromObject(i)),
    }));
  }

  async getById(pedidoId: number): Promise<PedidoProduccion | null> {
    try {
      const pedido = await this.dataSource.getById(pedidoId);
      return pedido ? PedidoProduccion.fromObject(pedido) : null;
    } catch (error) {
      console.error(`Error al obtener el pedido con ID ${pedidoId}:`, error);
      throw new Error("Error en el repositorio al obtener pedido por ID.");
    }
  }

  async update(id: number, data: Partial<PedidoProduccion>): Promise<PedidoProduccion> {
    try {
      const updated = await this.dataSource.update(id, data);
      return PedidoProduccion.fromObject(updated);
    } catch (error) {
      console.error(`Error al actualizar el pedido con ID ${id}:`, error);
      throw new Error("Error en el repositorio al actualizar pedido.");
    }
  }

  // Nuevos métodos
  async getDetallesPorPedido(pedidoId: number): Promise<any[]> {
    try {
      // Ahora usamos la relación correcta con el campo `id_detallePedido` para obtener los detalles
      const detalles = await prisma.detalleOrden.findMany({
        where: { pedidoId: pedidoId },
      });
      return detalles;
    } catch (error) {
      console.error("Error al obtener los detalles del pedido:", error);
      throw error;
    }
  }

  async getDetallesProduccionPorPedido(pedidoId: number): Promise<any[]> {
    try {
      // Aquí estamos utilizando el campo `id_detallePedido` para filtrar por los detalles del pedido
      const detallesProduccion = await prisma.prod_pedido_produccion.findMany({
        where: { id_detallePedido: { in: [pedidoId] } }, // Usamos `id_detallePedido` para filtrar
      });
      return detallesProduccion;
    } catch (error) {
      console.error("Error al obtener los detalles de producción del pedido:", error);
      throw error;
    }
  }
}
