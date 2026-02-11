import { prisma } from "../../../data/postgres";
import { PedidoRecetaProduccionDatasource } from "../../../domain/datasources/produccion/pedido-produccion.datasource";
import { FindOneProdPedidoRecetaDto } from "../../../domain/dtos/produccion/pedidoReceta/find-one-prod-pedido-receta.dto";
import { UpdateProdPedidoRecetaDto } from "../../../domain/dtos/produccion/pedidoReceta/update-prod-pedido-receta.dto";
import { ProdPedidoReceta } from "../../../domain/entities/produccion/prod-pedido-receta.entity";
import { CustomError } from "../../../domain/errors/custom.error";
import { Prisma } from "@prisma/client";

import { CreateProdPedidoRecetaDto } from "../../../domain/dtos/produccion/pedidoReceta/create-prod-pedido-receta.dto";

export class PedidoRecetaDatasourceImpl
  implements PedidoRecetaProduccionDatasource {
  async create(dto: CreateProdPedidoRecetaDto): Promise<ProdPedidoReceta> {
    const created = await prisma.prod_pedido_receta.create({
      data: {
        pedido_produccionid: dto.pedido_produccionid,
        item: dto.item,
        descripcion: dto.descripcion,
        cantidad_base: dto.cantidad_base,
        cantidad_requerida: dto.cantidad_requerida,
        nombre_unidad: dto.nombre_unidad,
        id_almacen: dto.id_almacen,
        mpUtilizada: dto.mpUtilizada,
        mp1ra: 0,
        mp2da: 0,
        mp3ra: 0,
        create_by: 1,
        state: true,
      },
      include: {
        almacen: { select: { id: true, name: true } },
      },
    });

    return ProdPedidoReceta.fromObject(created);
  }

  async findByPedidoId(
    dto: FindOneProdPedidoRecetaDto
  ): Promise<ProdPedidoReceta[]> {
    await this.ensureRecetasForPedido(dto.id);

    const whereClause: Prisma.prod_pedido_recetaWhereInput = {
      pedido_produccionid: dto.id,
    };

    if (dto.id_almacen) {
      whereClause.id_almacen = dto.id_almacen;
    }

    const rows = await prisma.prod_pedido_receta.findMany({
      where: whereClause,
      orderBy: { id: "asc" },
      include: {
        almacen: { select: { id: true, name: true } },
      },
    });

    return rows.map(ProdPedidoReceta.fromObject);
  }

  async updateById(dto: UpdateProdPedidoRecetaDto): Promise<ProdPedidoReceta> {
    const exists = await prisma.prod_pedido_receta.findUnique({
      where: { id: dto.id },
    });
    if (!exists) throw CustomError.notFound("Registro de receta no encontrado");

    const updated = await prisma.prod_pedido_receta.update({
      where: { id: dto.id },
      data: dto.values,
      include: { almacen: true },
    });

    return ProdPedidoReceta.fromObject(updated);
  }

  private async ensureRecetasForPedido(pedidoId: number): Promise<void> {
    const already = await prisma.prod_pedido_receta.count({
      where: { pedido_produccionid: pedidoId },
    });
    if (already > 0) return;

    const pedido = await prisma.prod_pedido_produccion.findUnique({
      where: { id: pedidoId },
      include: {
        detallePedido: {
          include: { producto: true },
        },
      },
    });

    if (!pedido) throw CustomError.notFound(`Pedido ${pedidoId} no existe`);
    if (!pedido.detallePedido?.producto) {
      throw CustomError.badRequest("El pedido no tiene producto asociado");
    }

    const productoPadre = pedido.detallePedido.producto;
    const padreId = productoPadre.id;

    const recetaBase = await prisma.prod_receta.findMany({
      where: { productos_id: padreId, state: true },
    });

    if (recetaBase.length === 0) {
      console.warn(
        `[Pedido ${pedidoId}] El producto ${productoPadre.codigo} no tiene receta en prod_receta`
      );
      return;
    }

    const existentes = await prisma.prod_pedido_receta.findMany({
      where: { pedido_produccionid: pedidoId },
      select: { item: true, id_almacen: true },
    });
    const setExist = new Set(
      existentes.map((e) => `${e.item}|${e.id_almacen}`)
    );

    const lotes: Prisma.prod_pedido_recetaCreateManyInput[] = [];
    for (const r of recetaBase) {
      const key = `${r.item}|${r.id_almacen}`;
      if (setExist.has(key)) continue;

      lotes.push({
        item: r.item ?? "",
        id_almacen: r.id_almacen,
        descripcion: r.descripcion,
        cantidad_real: null,
        cantidad_base: r.cantidad_base,
        cantidad_requerida: r.cantidad_requerida,
        nombre_unidad: r.nombre_unidad,
        pedido_produccionid: pedidoId,
        create_by: 1,
        state: true,
        mpUtilizada: 0,
        mp1ra: 0,
        mp2da: 0,
        mp3ra: 0,
      });
    }

    if (!lotes.length) return;

    for (let i = 0; i < lotes.length; i += 1000) {
      await prisma.prod_pedido_receta.createMany({
        data: lotes.slice(i, i + 1000),
        skipDuplicates: true,
      });
    }
  }
}
