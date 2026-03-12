import { prisma } from "../../data/postgres";
import {
  ConsolidadoPorProducto,
  DetalleOrdenDatasource,
} from "../../domain/datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../domain/entities/DetalleOrden.entity";
import { Pedido } from "../../domain/entities/pedido.entity";
import { CustomError } from "../../domain/errors/custom.error";

export class DetalleOrdenDataSourceImpl implements DetalleOrdenDatasource {
  async create(
    createDetalleOrdenDto: CreateDetalleOrdenDto
  ): Promise<DetalleOrden> {
    try {
      const existe = await prisma.detalleOrden.findFirst({
        where: {
          pedidoId: createDetalleOrdenDto.pedidoId,
          productoId: createDetalleOrdenDto.productoId,
        },
      });
      if (existe) {
        throw new CustomError(400, "Este producto ya está agregado al pedido.");
      }

      const precioNormalizado = Number(createDetalleOrdenDto.precio);
      const precio = Number.isFinite(precioNormalizado) ? precioNormalizado : 0;

      const newDetalle = await prisma.detalleOrden.create({
        data: {
          pedidoId: createDetalleOrdenDto.pedidoId,
          productoId: createDetalleOrdenDto.productoId,
          cantidad: createDetalleOrdenDto.cantidad,
          precio,
          createdBy: createDetalleOrdenDto.createdBy,
          updatedBy: createDetalleOrdenDto.updatedBy,
        },
        include: {
          pedido: true,
          producto: true,
        },
      });
      const pedido = await prisma.pedido.findUnique({
        where: { id: createDetalleOrdenDto.pedidoId },
      });
      if (!pedido) {
        throw CustomError.badRequest("El Pedido no existe");
      }

      const producto = await prisma.producto.findUnique({
        where: { id: createDetalleOrdenDto.productoId },
      });
      if (!producto) {
        throw CustomError.badRequest("El Producto no existe");
      }

      if (createDetalleOrdenDto.createdBy || createDetalleOrdenDto.updatedBy) {
        const auditUser = createDetalleOrdenDto.createdBy || createDetalleOrdenDto.updatedBy;
        prisma.pedido.update({
          where: { id: createDetalleOrdenDto.pedidoId },
          data: {
            updatedBy: auditUser,
            actualizadoEl: new Date()
          }
        }).catch(console.error);
      }

      return DetalleOrden.fromObject(newDetalle);
    } catch (error) {
      if (error instanceof CustomError) {
        console.error(`CustomError: ${error.message}`);
        throw error;
      } else if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
        throw CustomError.internalServer(
          "Error inesperado al crear el detalle de la orden."
        );
      } else {
        console.error("Error desconocido:", error);
        throw CustomError.internalServer(
          "Error desconocido al crear el detalle de la orden."
        );
      }
    }
  }

  async getAll(): Promise<DetalleOrden[]> {
    const detallesOrdenDB = await prisma.detalleOrden.findMany({
      include: {
        producto: {
          select: {
            nombre: true,
            codigo: true,
            cantidadDisponible: true,
          },
        },
        pedido: {
          select: {
            deudorId: true,
            tiendaId: true,
          },
        },
      },
    });
    return detallesOrdenDB.map((data) => {
      const detalle = DetalleOrden.fromObject({
        ...data,
        nombreProducto: data.producto?.nombre,
        codigo: data.producto?.codigo,
        cantidadDisponible: data.producto?.cantidadDisponible?.toString(),
        deudorId: data.pedido?.deudorId ?? null,
        tiendaId: data.pedido?.tiendaId ?? null,
        fecha_ingreso: data.fecha_ingreso ?? new Date(),
      });
      return detalle;
    });
  }

  async getByPedidoId(pedidoId: number): Promise<DetalleOrden[]> {
    const detallesOrdenDB = await prisma.detalleOrden.findMany({
      where: { pedidoId },
      include: {
        producto: {
          select: {
            nombre: true,
            codigo: true,
            cantidadDisponible: true,
          },
        },
        pedido: {
          select: {
            deudorId: true,
            tiendaId: true,
            comentarioDisplay: true,
            fechaOrdenDisplay: true,
          },
        },
      },
    });

    if (!detallesOrdenDB || detallesOrdenDB.length === 0) {
      console.log(`El pedido ${pedidoId} no tiene detalles aún`);
      return [];
    }

    return detallesOrdenDB.map((data) =>
      DetalleOrden.fromObject({
        ...data,
        nombreProducto: data.producto?.nombre,
        codigo: data.producto?.codigo,
        cantidadDisponible: data.producto?.cantidadDisponible,
        comentarioDisplay: data.pedido?.comentarioDisplay,
        fechaOrdenDisplay: data.pedido?.fechaOrdenDisplay,
      })
    );
  }

  async delete(id: number, userId?: number): Promise<void> {
    const detalleExistente = await prisma.detalleOrden.findUnique({
      where: { id: id },
    });

    if (!detalleExistente) {
      throw CustomError.notFound(
        `No se encontró el detalle de orden con id ${id}.`
      );
    }

    await prisma.detalleOrden.delete({
      where: { id: detalleExistente.id },
    });

    if (userId) {
      prisma.pedido.update({
        where: { id: detalleExistente.pedidoId },
        data: {
          updatedBy: userId,
          actualizadoEl: new Date()
        }
      }).catch(err => {
        console.error(`Error updating parent pedido ${detalleExistente.pedidoId} audit fields:`, err);
      });
    }
  }

  async getPedidoModeloByDeudorId(
    deudorId: number,
    pedidoId: number,
    tiendaId: number
  ): Promise<any[]> {
    console.log(
      `Obteniendo todos los productos activos para deudorId: ${deudorId}, pedidoId: ${pedidoId}, tiendaId: ${tiendaId}`
    );

    const productos = await prisma.producto.findMany({
      where: {
        estaActivo: true,
        deudores: {
          some: {
            deudorId: deudorId,
            estado: true,
          },
        },
      },
      select: {
        id: true,
        nombre: true,
        codigo: true,
        cantidadDisponible: true,
      },
    });

    if (productos.length === 0) {
      console.log(
        "No se encontraron productos activos para el deudor especificado."
      );
      return [];
    }

    console.log(`Se encontraron ${productos.length} productos activos.`);

    const detallesExistentes = await prisma.detalleOrden.findMany({
      where: {
        pedidoId: pedidoId,
        productoId: { in: productos.map((p) => p.id) },
      },
      select: { productoId: true },
    });

    const idsExistentes = new Set(detallesExistentes.map((d) => d.productoId));

    const productosNuevos = productos.filter((p) => !idsExistentes.has(p.id));

    if (productosNuevos.length > 0) {
      await prisma.detalleOrden.createMany({
        data: productosNuevos.map((p) => ({
          pedidoId: pedidoId,
          productoId: p.id,
          cantidad: 0,
          precio: 0,
        })),
        skipDuplicates: true,
      });
      console.log(`Se insertaron ${productosNuevos.length} nuevos detalles.`);
    } else {
      console.log("Todos los productos activos ya estaban en el pedido.");
    }

    const detallesFinales = await prisma.detalleOrden.findMany({
      where: {
        pedidoId: pedidoId,
        productoId: { in: productos.map((p) => p.id) },
      },
      include: {
        producto: {
          select: {
            nombre: true,
            codigo: true,
            cantidadDisponible: true,
          },
        },
      },
    });

    return detallesFinales.map((d) => ({
      detallePedidoId: d.id,
      productoId: d.productoId,
      nombreProducto: d.producto?.nombre,
      codigo: d.producto?.codigo,
      cantidad: d.cantidad,
      cantidadDisponible: d.producto?.cantidadDisponible,
    }));
  }

  async updatedById(
    updateDetalleOrdenDto: UpdateDetalleOrdenDto
  ): Promise<DetalleOrden> {
    const { id, pedidoId, cantidad, fecha_ingreso } = updateDetalleOrdenDto;
    const existingDetalle = await prisma.detalleOrden.findFirst({
      where: {
        id,
        pedidoId,
      },
    });
    if (!existingDetalle) {
      throw CustomError.notFound(
        `No se encontró el detalle de orden con id ${id} y pedidoId ${pedidoId}.`
      );
    }
    try {
      const updatedDetalle = await prisma.detalleOrden.update({
        where: { id },
        data: {
          cantidad,
          fecha_ingreso,
          updatedBy: updateDetalleOrdenDto.updatedBy,
        },
        include: {
          pedido: true,
          producto: true,
        },
      });

      if (updateDetalleOrdenDto.updatedBy) {
        prisma.pedido.update({
          where: { id: updatedDetalle.pedidoId },
          data: {
            updatedBy: updateDetalleOrdenDto.updatedBy,
            actualizadoEl: new Date()
          }
        }).catch(console.error);
      }

      return DetalleOrden.fromObject(updatedDetalle);
    } catch (error) {
      if (error instanceof Error) {
        console.error(
          `Error al actualizar el detalle de orden: ${error.message}`
        );
        throw CustomError.internalServer(
          "Error inesperado al actualizar el detalle de la orden."
        );
      } else {
        throw CustomError.internalServer(
          "Error desconocido al actualizar el detalle de la orden."
        );
      }
    }
  }

  async copyLastPedidoDetalles(params: {
    ciudadId: number;
    deudorId: number;
    tiendaId: number;
    usuarioId: number;
  }): Promise<{ pedido: Pedido; detalles: DetalleOrden[] }> {
    const { ciudadId, deudorId, tiendaId, usuarioId } = params;

    const pedidoNuevo = await prisma.pedido.create({
      data: {
        ciudadId,
        deudorId,
        tiendaId,
        usuarioId,
        estadoId: 1,
        comentario: "",
        creadoEl: new Date(),
        fechaOrden: new Date(),
      },
    });

    const pedidoAnterior = await prisma.pedido.findFirst({
      where: {
        deudorId,
        tiendaId,
        estadoId: { in: [2, 3, 5] },
      },
      orderBy: { fechaOrden: "desc" },
      include: {
        detallesPedido: {
          include: {
            producto: true,
          },
        },
      },
    });

    if (!pedidoAnterior) {
      throw CustomError.notFound("No existe un pedido aprobado anterior.");
    }

    if (pedidoAnterior.detallesPedido.length === 0)
      throw CustomError.badRequest(
        "El último pedido no tiene detalles que copiar."
      );

    const detallesActivos = pedidoAnterior.detallesPedido.filter(
      (d) => d.producto && d.producto.estaActivo
    );

    if (detallesActivos.length > 0) {
      await prisma.detalleOrden.createMany({
        data: detallesActivos.map((d) => ({
          pedidoId: pedidoNuevo.id,
          productoId: d.productoId,
          cantidad: d.cantidad,
          precio: d.precio,
          createdBy: usuarioId,
        })),
        skipDuplicates: true,
      });
    }

    const detallesNuevos = await prisma.detalleOrden.findMany({
      where: { pedidoId: pedidoNuevo.id },
      include: {
        producto: {
          select: { nombre: true, codigo: true, cantidadDisponible: true },
        },
      },
    });

    return {
      pedido: pedidoNuevo,
      detalles: detallesNuevos.map((d) =>
        DetalleOrden.fromObject({
          ...d,
          nombreProducto: d.producto?.nombre,
          codigo: d.producto?.codigo,
          cantidadDisponible: d.producto?.cantidadDisponible,
        })
      ),
    };
  }

  async getAllByRoleId(roleId: number): Promise<ConsolidadoPorProducto[]> {
    const detalles = await prisma.detalleOrden.findMany({
      where: {
        pedido: {
          estadoId: { gte: 5 },
          NOT: {
            procesoEtapa: {
              some: {
                etapa: {
                  nombre: 'Archivado/Finalizado',
                  proceso: { name: 'Compras' },
                },
              },
            },
          },
        },
      },
      include: {
        producto: {
          select: { nombre: true, codigo: true, cantidadDisponible: true },
        },
        pedido: {
          select: {
            fechaOrden: true,
            deudorId: true,
            deudor: { select: { nombre: true, correlativo: true } },
          },
        },
      },
    });

    const deudorIds = [...new Set(detalles.map(d => d.pedido.deudorId).filter(Boolean))] as number[];
    const productoIds = [...new Set(detalles.map(d => d.productoId))];

    const compras = await prisma.compras.findMany({
      where: {
        deudorId: { in: deudorIds },
        productoId: { in: productoIds },
        estado: true,
      },
      include: {
        asignaciones: {
          include: { proveedor: true },
        },
      },
    });

    const proveedoresPorCompra = new Map<string, any[]>();
    for (const compra of compras) {
      const key = `${compra.productoId}_${compra.deudorId}`;
      proveedoresPorCompra.set(key, compra.asignaciones || []);
    }

    const map = new Map<string, ConsolidadoPorProducto>();

    for (const raw of detalles) {
      const deudorId = raw.pedido.deudorId!;
      const nombreDeudor = raw.pedido.deudor.nombre;
      const nombreCorrelativo = raw.pedido.deudor.correlativo;
      const fechaOrden = raw.pedido.fechaOrden;
      // UNIFICACIÓN: Agrupamos solo por producto y deudor para coincidir con la tabla de Compras
      const key = `${raw.productoId}_${deudorId}`;
      const compraKey = key;

      const entidad = DetalleOrden.fromObject({
        ...raw,
        nombreProducto: raw.producto.nombre,
        codigo: raw.producto.codigo,
        cantidadDisponible: raw.producto.cantidadDisponible?.toString(),
        fecha_ingreso: raw.fecha_ingreso ?? null,
      });

      if (!map.has(key)) {
        const asignacionesRaw = proveedoresPorCompra.get(compraKey) || [];
        const proveedoresMap = new Map<number, any>();

        for (const asig of asignacionesRaw) {
          if (proveedoresMap.has(asig.proveedorId)) {
            proveedoresMap.get(asig.proveedorId).cantidad += asig.cantidad;
          } else {
            proveedoresMap.set(asig.proveedorId, {
              proveedorId: asig.proveedorId,
              nombre: asig.proveedor.nombre,
              cantidad: asig.cantidad,
              fecha_ingreso: asig.creadoEl,
            });
          }
        }

        map.set(key, {
          productoId: raw.productoId,
          nombreProducto: raw.producto.nombre,
          codigo: raw.producto.codigo,
          deudorId,
          nombreDeudor,
          nombreCorrelativo,
          cantidadTotal: entidad.cantidad,
          fechaOrden: fechaOrden,
          items: [entidad],
          proveedorId: Array.from(proveedoresMap.keys()),
          proveedoresAsignados: Array.from(proveedoresMap.values()),
        });
      } else {
        const grupo = map.get(key)!;
        grupo.cantidadTotal += entidad.cantidad;
        grupo.items.push(entidad);
      }
    }

    return Array.from(map.values());
  }
}
