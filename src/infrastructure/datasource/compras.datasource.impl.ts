import { Compras } from "../../domain/entities/compras.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { ComprasDatasource } from "../../domain/datasources/compras.datasource";
import { CreateComprasDto } from "../../domain/dtos/compras/create-compras";
import { UpdateComprasDto } from "../../domain/dtos/compras/update.compras";


export class ComprasDataSourceImpl implements ComprasDatasource {
  async create(createComprasDto: CreateComprasDto): Promise<Compras> {
    try {
      const newDoc = await prisma.compras.create({
        data: {
          productoId: createComprasDto.productoId,
          codigo: createComprasDto.codigo ?? '',
          nombre: createComprasDto.nombre,
          deudorId: createComprasDto.deudorId,
          cantidad: createComprasDto.cantidad,
          pedido_venta: createComprasDto.pedido_venta,
          pedido_compra: createComprasDto.pedido_compra,
          estado: createComprasDto.estado ?? true,
          fecha: createComprasDto.fecha ?? new Date(),
        },
      });

      console.log('Compra creada exitosamente');
      return Compras.fromObject(newDoc);
    } catch (error) {
      if (error instanceof CustomError) {
        console.error(error.message);
      } else {
        console.error('Error al crear la Compra:', error);
      }
      throw error;
    }
  }



  async updatedById(updateComprasDto: UpdateComprasDto): Promise<Compras> {
    const { id, codigo } = updateComprasDto;

    const cleanUpdateData: any = {};

    Object.keys(updateComprasDto).forEach((key) => {
      const keyTyped = key as keyof typeof updateComprasDto;
      if (updateComprasDto[keyTyped] !== undefined) {
        cleanUpdateData[keyTyped] = updateComprasDto[keyTyped];
      }
    });

    delete cleanUpdateData.id;

    if (codigo) {
      const duplicate = await prisma.compras.findFirst({
        where: {
          AND: [
            { id: { not: id } },
            { codigo },
            { estado: true },
          ],
        },
      });

      if (duplicate) {
        throw CustomError.badRequest('Ya existe un registro con los mismos datos activos');
      }
    }

    const updatedDoc = await prisma.compras.update({
      where: { id },
      data: {
        ...cleanUpdateData,
      },
    });

    console.log('Compra actualizada exitosamente');
    return Compras.fromObject(updatedDoc);
  }



  async getAll(roleId: number): Promise<Compras[]> {
    const comprasDB = await prisma.compras.findMany({
      where: {
        estado: true,
        NOT: {
          procesoEtapaCompras: {
            some: {
              etapa: {
                nombre: 'Archivado/Finalizado',
                proceso: { name: 'Compras' },
              },
            },
          },
        },
      },
      select: {
        id: true,
        productoId: true,
        codigo: true,
        nombre: true,
        deudorId: true,
        cantidad: true,
        pedido_compra: true,
        estado: true,
        fecha: true,
        fechaIngreso: true,
        deudor: {
          include: {
            tiendas: {
              select: { nombre: true },
            },
            pedidos: {
              select: { fechaOrden: true },
            },
          },
        },
        asignaciones: {
          include: {
            proveedor: {
              select: { id: true, nombre: true },
            },
          },
        },
        exportado: true,
      },
    });

    //console.log("Compras encontradas:", comprasDB.length);


    return comprasDB.map((data) => {
      const proveedores = data.asignaciones?.map((asig: any) => ({
        id: asig.proveedor?.id || 0,
        nombre: asig.proveedor?.nombre || "Proveedor desconocido",
        cantidad: asig.cantidad ?? 0,
      })) || [];

      const cantidadTotalAsignada = proveedores.reduce((sum, p) => sum + p.cantidad, 0);
      const nombreTienda = data.deudor.tiendas?.[0]?.nombre || "Sin tienda";
      const exportado = data.exportado ?? false;

      const compra = new Compras({
        id: data.id,
        productoId: data.productoId,
        codigo: data.codigo,
        nombre: data.nombre,
        deudorId: data.deudorId,
        estado: data.estado,
        fecha: data.fecha,
        fechaIngreso: data.fechaIngreso,
        cantidad: data.cantidad ?? undefined,
        cantidadAsignada: cantidadTotalAsignada,
        pedido_compra: data.pedido_compra ?? undefined,
        nombreDeu: data.deudor?.nombre ?? '',
        nombreCorrelativo: data.deudor?.correlativo ?? '',
        fechaOrden: data.deudor?.pedidos?.[0]?.fechaOrden || null,
        nombreProveedor: proveedores.map((p) => p.nombre).join(", ") || "Sin proveedores",
        nombreTienda,
        exportado,
      });

      return {
        ...compra,
        proveedoresAsignados: proveedores.map((p) => ({
          proveedorId: p.id,
          nombre: p.nombre,
          cantidad: p.cantidad,
        })),
      };
    });
  }


  async asignarProveedor(compraId: number, proveedorId: number, cantidad: number): Promise<void> {
    try {
      await prisma.$transaction(async (tx) => {
        const compra = await tx.compras.findUnique({
          where: { id: compraId },
          include: {
            asignaciones: true,
            procesoEtapaCompras: {
              include: { etapa: true },
              orderBy: { id: 'desc' },
              take: 1
            }
          }
        });

        if (!compra) {
          throw CustomError.badRequest('La compra especificada no existe.');
        }

        const cantidadTotalAsignada = compra.asignaciones.reduce((sum, asig) => sum + asig.cantidad, 0);

        if (cantidadTotalAsignada + cantidad > (compra.cantidad || 0)) {
          throw CustomError.badRequest('La cantidad a asignar excede la cantidad solicitada de la compra.');
        }

        const asignacionExistente = compra.asignaciones.find(a => a.proveedorId === proveedorId);

        if (asignacionExistente) {
          await tx.proveedorAsignado.update({
            where: { id: asignacionExistente.id },
            data: { cantidad: asignacionExistente.cantidad + cantidad }
          });
        } else {
          await tx.proveedorAsignado.create({
            data: { compraId, proveedorId, cantidad }
          });
        }

        const etapaActual = compra.procesoEtapaCompras[0];
        if (!etapaActual || etapaActual.etapa.nombre !== 'Asignado') {
          const etapaAsignado = await tx.etapa.findFirst({
            where: { nombre: 'Asignado', proceso: { name: 'Compras' } }
          });
          if (etapaAsignado) {
            await tx.proceso_etapa_compras.create({
              data: {
                compra_id: compraId,
                etapa_id: etapaAsignado.id,
                usuario_id: 1, // Backend / Sistema
                comentario: `Transición automática a Asignado. Proveedor: ${proveedorId}`,
                estado: true,
                create_by: 1
              }
            });
          }
        }
      });

      console.log(`Proveedor ${proveedorId} asignado correctamente a compra ${compraId}`);
    } catch (error) {
      console.error('Error al asignar proveedor:', error);
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.badRequest('No se pudo asignar el proveedor.');
    }
  }

  async desasignarProveedor(compraId: number, proveedorId: number): Promise<void> {
    try {
      await prisma.proveedorAsignado.deleteMany({
        where: { compraId, proveedorId }
      });
      console.log(`Proveedor ${proveedorId} desasignado de compra ${compraId}`);
    } catch (error) {
      console.error('Error al desasignar proveedor:', error);
      throw new Error('No se pudo desasignar el proveedor.');
    }
  }



  async getById(id: number): Promise<Compras | null> {
    const getOneData = await prisma.compras.findFirst({ where: { id, estado: true } });

    if (!getOneData) throw CustomError.badRequest('Compra no encontrada o no existe en la DB');

    return Compras.fromObject(getOneData);
  }



  public async createConsolidation(estadoId: number, fecha?: string): Promise<Compras[]> {
    try {
      const wherePedido: any = {
        estadoId: { gte: estadoId },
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
      };
      if (fecha) {
        const startOfDay = new Date(fecha);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(fecha);
        endOfDay.setHours(23, 59, 59, 999);
        wherePedido.fechaOrden = { gte: startOfDay, lte: endOfDay };
      }

      const detallesNuevos = await prisma.detalleOrden.findMany({
        where: {
          isConsolidated: false,
          pedido: { ...wherePedido },
        },
        include: { pedido: true },
      });

      if (detallesNuevos.length === 0) {
        console.log("No hay detalles nuevos para consolidar");
        return [];
      }

      const mapConsolidado = new Map<string, { total: number; detalleOrdenIds: number[] }>();
      const detalleIdsProcesados: number[] = [];
      for (const det of detallesNuevos) {
        const clave = `${det.productoId}-${det.pedido.deudorId}`;
        if (!mapConsolidado.has(clave)) {
          mapConsolidado.set(clave, { total: det.cantidad, detalleOrdenIds: [det.id] });
        } else {
          const grupo = mapConsolidado.get(clave)!;
          grupo.total += det.cantidad;
          grupo.detalleOrdenIds.push(det.id);
        }
        detalleIdsProcesados.push(det.id);
      }

      const resultado: Compras[] = [];
      const fechaConsolidacion = fecha ? new Date(fecha) : new Date();

      const etapaPendiente = await prisma.etapa.findFirst({
        where: { nombre: 'Pendiente', proceso: { name: 'Compras' } }
      });

      for (const [clave, { total: cantidad, detalleOrdenIds }] of mapConsolidado.entries()) {
        const [strProd, strDeudor] = clave.split("-");
        const productoId = Number(strProd);
        const deudorId = Number(strDeudor);

        const compraFinal = await this.createOrUpdateCompra(productoId, deudorId, cantidad, fechaConsolidacion, etapaPendiente?.id);
        if (!compraFinal) continue;



        resultado.push(compraFinal);
      }
      await prisma.detalleOrden.updateMany({
        where: { id: { in: detalleIdsProcesados } },
        data: { isConsolidated: true },
      });

      console.log("Consolidación completada. Se han actualizado/creado", resultado.length, "filas en compras.");
      return resultado;
    } catch (error) {
      console.error("Error al consolidar compras:", error);
      throw CustomError.internalServer("Error inesperado al consolidar compras.");
    }
  }

  private async createOrUpdateCompra(
    productoId: number,
    deudorId: number,
    cantidadNuevosDetalles: number,
    fechaConsolidacion: Date,
    etapaPendienteId?: number
  ): Promise<Compras | null> {
    const inicioDia = new Date(fechaConsolidacion);
    inicioDia.setHours(0, 0, 0, 0);
    const finDia = new Date(fechaConsolidacion);
    finDia.setHours(23, 59, 59, 999);

    const producto = await prisma.producto.findUnique({
      where: { id: productoId },
      select: { codigo: true, nombre: true },
    });
    if (!producto) {
      console.log(`Producto ${productoId} no existe; se omite`);
      return null;
    }

    // Verificar si la compra ya existe activa para ese producto y deudor
    const compraExistente = await prisma.compras.findFirst({
      where: {
        productoId,
        deudorId,
        estado: true,
      },
    });

    if (compraExistente) {
      // Si ya existe, actualiza la cantidad
      const nuevaCantidad = (compraExistente.cantidad ?? 0) + cantidadNuevosDetalles;
      const updated = await prisma.compras.update({
        where: { id: compraExistente.id },
        data: { cantidad: nuevaCantidad },
      });
      console.log(`Se actualiza compra id=${compraExistente.id}, nueva cantidad=${nuevaCantidad}`);
      return Compras.fromObject(updated);
    } else {
      // Si no existe, crea una nueva compra
      const createData: any = {
        productoId,
        codigo: producto.codigo ?? '',
        nombre: producto.nombre,
        deudorId,
        cantidad: cantidadNuevosDetalles,
        pedido_venta: 0,
        pedido_compra: 0,
        estado: true,
        fecha: fechaConsolidacion,
      };

      if (etapaPendienteId) {
        createData.procesoEtapaCompras = {
          create: {
            usuario_id: 1,
            comentario: 'Compra generada automáticamente en Consolidación',
            estado: true,
            create_by: 1,
            etapa_id: etapaPendienteId,
          }
        };
      }

      const newDoc = await prisma.compras.create({
        data: createData,
      });
      console.log(`Se crea NUEVA compra para producto=${productoId}, cant=${cantidadNuevosDetalles}`);
      return Compras.fromObject(newDoc);
    }
  }




  public async getConsolidatedByFecha(fecha: string): Promise<Compras[]> {
    const startOfDay = new Date(fecha);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(fecha);
    endOfDay.setHours(23, 59, 59, 999);

    const comprasDB = await prisma.compras.findMany({
      where: {
        estado: true,
        fecha: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    console.log(`Compras encontradas en fecha ${fecha}:`, comprasDB.length);
    return comprasDB.map(data => Compras.fromObject(data));
  }



  async delete(id: number): Promise<void> {
    try {
      const compra = await prisma.compras.findUnique({ where: { id } });

      if (!compra) {
        throw CustomError.badRequest('Compra no encontrada');
      }

      await prisma.compras.delete({ where: { id } });
      console.log('Compra eliminada exitosamente');
    } catch (error) {
      console.error('Error al eliminar la compra:', error);
      throw error;
    }
  }


  async updateFecha(updateComprasDto: UpdateComprasDto): Promise<Compras> {
    const { id, fechaIngreso } = updateComprasDto;

    console.log('Fecha recibida:', fechaIngreso);

    let fechaOrdenActualizada: Date;

    if (typeof fechaIngreso === 'string') {
      const [dia, mes, anio] = fechaIngreso.split('/').map(Number);
      if (!dia || !mes || !anio) {
        throw new CustomError(400, 'Formato de fecha inválido. Use dd/MM/yyyy');
      }
      fechaOrdenActualizada = new Date(anio, mes - 1, dia);
      fechaOrdenActualizada.setHours(0, 0, 0, 0);
    } else {
      throw new CustomError(400, 'La fecha debe ser una cadena en formato dd/MM/yyyy');
    }

    console.log('Fecha convertida:', fechaOrdenActualizada);

    const updatedDoc = await prisma.compras.update({
      where: { id },
      data: {
        fechaIngreso: fechaOrdenActualizada
      }
    });

    return Compras.fromObject(updatedDoc);
  }

}