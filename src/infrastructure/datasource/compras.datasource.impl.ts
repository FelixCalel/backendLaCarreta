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
          proveedorId: createComprasDto.proveedorId,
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

    // Construimos los datos a actualizar
    const cleanUpdateData: any = {};
    Object.keys(updateComprasDto).forEach((key) => {
      const keyTyped = key as keyof typeof updateComprasDto;
      if (updateComprasDto[keyTyped] !== undefined) {
        cleanUpdateData[keyTyped] = updateComprasDto[keyTyped];
      }
    });

    // Elimina la propiedad "id" porque no se puede actualizar
    delete cleanUpdateData.id;

    // Chequeo de duplicado (si lo necesitas para 'codigo')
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

    // *** Aquí viene el cambio importante ***
    // Si viene 'proveedorId' en el DTO, lo convertimos a la estructura { proveedor: { connect: { id: X } } }
    // y luego eliminamos el 'proveedorId' original de cleanUpdateData.
    if (cleanUpdateData.hasOwnProperty('proveedorId')) {
      const proveedorId = cleanUpdateData.proveedorId;

      if (proveedorId === null) {
        // Si deseas permitir quitar el proveedor, podrías usar disconnect
        cleanUpdateData.proveedor = { disconnect: true };
      } else {
        cleanUpdateData.proveedor = {
          connect: { id: proveedorId },
        };
      }

      // Importante: eliminar el campo para que Prisma no grite "Unknown argument"
      delete cleanUpdateData.proveedorId;
    }

    // Finalmente hacemos update
    const updatedDoc = await prisma.compras.update({
      where: { id },
      data: {
        ...cleanUpdateData,
      },
    });

    console.log('Compra actualizada exitosamente');
    return Compras.fromObject(updatedDoc);
  }



  async getAll(): Promise<Compras[]> {
    const comprasDB = await prisma.compras.findMany({
        where: { estado: true },
        include: {
            deudor: {
                include: {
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
        },
    });

    console.log('Compras encontradas:', comprasDB.length);

    return comprasDB.map((data) => {
        const fechaOrden = data.deudor?.pedidos?.[0]?.fechaOrden || null;

        const proveedores = data.asignaciones?.map((asignacion) => ({
            id: asignacion.proveedor?.id || 0,
            nombre: asignacion.proveedor?.nombre || "Proveedor desconocido",
            cantidad: asignacion.cantidad, // Cantidad asignada por proveedor
        })) || [];

        const cantidadTotalAsignada = proveedores.reduce((sum, p) => sum + p.cantidad, 0);

        return new Compras({
            id: data.id,
            productoId: data.productoId,
            codigo: data.codigo,
            nombre: data.nombre,
            deudorId: data.deudorId,
            estado: data.estado,
            fecha: data.fecha,
            cantidad: data.cantidad ?? undefined,
            cantidadAsignada: cantidadTotalAsignada, 
            proveedorId: proveedores.map(p => p.id),
            nombreDeu: data.deudor?.nombre ?? '',
            nombreCorrelativo: data.deudor?.correlativo ?? '',
            fechaOrden: fechaOrden,
            nombreProveedor: proveedores.map(p => p.nombre).join(", ") || "Sin proveedores",
        });
    });
}

  


  async asignarProveedor(compraId: number, proveedorId: number, cantidad: number): Promise<void> {
    try {
      // Verificar si ya existe una asignación para este proveedor en la compra
      const asignacionExistente = await prisma.proveedorAsignado.findFirst({
        where: { compraId, proveedorId }
      });

      if (asignacionExistente) {
        // Si ya existe, solo actualiza la cantidad
        await prisma.proveedorAsignado.update({
          where: { id: asignacionExistente.id },
          data: { cantidad: asignacionExistente.cantidad + cantidad }
        });
      } else {
        // Si no existe, crea una nueva asignación
        await prisma.proveedorAsignado.create({
          data: { compraId, proveedorId, cantidad }
        });
      }

      console.log(`Proveedor ${proveedorId} asignado correctamente a compra ${compraId}`);
    } catch (error) {
      console.error('Error al asignar proveedor:', error);
      throw new Error('No se pudo asignar el proveedor.');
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
      const wherePedido: any = { estadoId };

      if (fecha) {
        const startOfDay = new Date(fecha);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(fecha);
        endOfDay.setHours(23, 59, 59, 999);
        wherePedido.fechaOrden = {
          gte: startOfDay,
          lte: endOfDay,
        };
      }

      const detallesNuevos = await prisma.detalleOrden.findMany({
        where: {
          isConsolidated: false,
          pedido: {
            ...wherePedido,
          },
        },
        include: {
          pedido: true,
        },
      });

      if (detallesNuevos.length === 0) {
        console.log("No hay detalles nuevos para consolidar");
        return [];
      }

      const mapConsolidado = new Map<string, number>();
      const detalleIdsProcesados: number[] = [];

      for (const det of detallesNuevos) {
        const deudorActualId = det.pedido.deudorId;
        const clave = `${det.productoId}-${deudorActualId}`;
        const sumaAnterior = mapConsolidado.get(clave) ?? 0;
        mapConsolidado.set(clave, sumaAnterior + det.cantidad);

        detalleIdsProcesados.push(det.id);
      }

      const resultado: Compras[] = [];
      const fechaConsolidacion = fecha ? new Date(fecha) : new Date();

      for (const [clave, cantidadNuevosDetalles] of mapConsolidado.entries()) {
        const [strProd, strDeudor] = clave.split("-");
        const productoId = Number(strProd);
        const deudorId = Number(strDeudor);

        const producto = await prisma.producto.findUnique({
          where: { id: productoId },
          select: { codigo: true, nombre: true },
        });
        if (!producto) {
          console.log(`Producto ${productoId} no existe; se omite`);
          continue;
        }

        const inicioDia = new Date(fechaConsolidacion);
        inicioDia.setHours(0, 0, 0, 0);
        const finDia = new Date(fechaConsolidacion);
        finDia.setHours(23, 59, 59, 999);

        const compraExistente = await prisma.compras.findFirst({
          where: {
            productoId,
            deudorId,
            estado: true,
            fecha: {
              gte: inicioDia,
              lte: finDia,
            },
          },
        });

        let compraFinal: Compras;
        if (compraExistente) {
          const nuevaCantidad = (compraExistente.cantidad ?? 0) + cantidadNuevosDetalles;
          const updated = await prisma.compras.update({
            where: { id: compraExistente.id },
            data: { cantidad: nuevaCantidad },
          });
          compraFinal = Compras.fromObject(updated);
          console.log(`Se actualiza compra id=${compraExistente.id}, nueva cantidad=${nuevaCantidad}`);
        } else {
          const proveedorId = null;
          const newDoc = await prisma.compras.create({
            data: {
              productoId,
              codigo: producto.codigo ?? "",
              nombre: producto.nombre,
              deudorId,
              proveedorId,
              cantidad: cantidadNuevosDetalles,
              pedido_venta: 0,
              pedido_compra: 0,
              estado: true,
              fecha: fechaConsolidacion,
            },
          });
          compraFinal = Compras.fromObject(newDoc);
          console.log(`Se crea NUEVA compra para producto=${productoId}, cant=${cantidadNuevosDetalles}`);
        }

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





  public async getConsolidatedByFecha(fecha: string): Promise<Compras[]> {
    const startOfDay = new Date(fecha);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(fecha);
    endOfDay.setHours(23, 59, 59, 999);

    const comprasDB = await prisma.compras.findMany({
      where: {
        estado: true, // Solo las activas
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
}