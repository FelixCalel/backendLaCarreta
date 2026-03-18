import { PrismaClient } from "@prisma/client";
import { PedidoPRespository } from "../../../domain/repositories/produccion/pedidoP.repository";
import { PedidoProduccion } from "../../../domain/entities/produccion/pedidoP.entities";
import { PedidoAgrupado, PedidoPDataSourceImpl } from "../../datasource/produccion/pedidoProd.datasource.impl";
import { prismaClientOptions } from "../../../config/prisma-client-options";

const prisma = new PrismaClient(prismaClientOptions);

export class PedidoPRepositoryImpl implements PedidoPRespository {
  constructor(private readonly dataSource: PedidoPDataSourceImpl) { }

  async getAll(): Promise<PedidoProduccion[]> {
    try {
      const pedidos = await this.dataSource.getAll();
      return pedidos.map(p => PedidoProduccion.fromObject(p));
    } catch (error) {
      console.error("Error al obtener pedidos de producción:", error);
      throw new Error("Error en el repositorio al obtener pedidos.");
    }
  }

  async getAllGroupedByPedido(etapaId?: number, completed?: boolean, user?: any): Promise<PedidoAgrupado[]> {
    const agrupados = await this.dataSource.getAllGroupedByPedido(etapaId, completed, user);
    return agrupados.map(g => ({
      pedidoId: g.pedidoId,
      tienda: g.tienda,
      pais: g.pais,
      deudorCodigo: g.deudorCodigo,
      deudorNombre: g.deudorNombre,
      items: g.items.map(i => PedidoProduccion.fromObject(i)),
    }));
  }

  async getUnassignedOrders(): Promise<PedidoAgrupado[]> {
    const agrupados = await this.dataSource.getUnassignedOrders();
    return agrupados.map(g => ({
      pedidoId: g.pedidoId,
      tienda: g.tienda,
      pais: g.pais,
      deudorCodigo: g.deudorCodigo,
      deudorNombre: g.deudorNombre,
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

  async updateMany(ids: number[], data: Partial<PedidoProduccion>): Promise<void> {
    try {
      await this.dataSource.updateMany(ids, data);
    } catch (error) {
      console.error("Error al actualizar múltiples pedidos:", error);
      throw new Error("Error en el repositorio al actualizar múltiples pedidos.");
    }
  }

  async getDetallesPorPedido(pedidoId: number): Promise<any[]> {
    try {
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
      const detallesProduccion = await prisma.prod_pedido_produccion.findMany({
        where: { id_detallePedido: { in: [pedidoId] } },
      });
      return detallesProduccion;
    } catch (error) {
      console.error("Error al obtener los detalles de producción del pedido:", error);
      throw error;
    }
  }

  async findRechazoByPedidoId(pedidoId: number): Promise<any | null> {
    return this.dataSource.findRechazoByPedidoId(pedidoId);
  }
}

