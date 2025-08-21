import { prisma } from "../../data/postgres";
import { ConsolidadoPorProducto, DetalleOrdenDatasource } from "../../domain/datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../domain/entities/DetalleOrden.entity";
import { Pedido } from "../../domain/entities/pedido.entity";
import { CustomError } from "../../domain/errors/custom.error";


export class DetalleOrdenDataSourceImpl implements DetalleOrdenDatasource {
    async create(createDetalleOrdenDto: CreateDetalleOrdenDto): Promise<DetalleOrden> {
        try {
            const newDetalle = await prisma.detalleOrden.create({
                data: {
                    pedidoId: createDetalleOrdenDto.pedidoId,
                    productoId: createDetalleOrdenDto.productoId,
                    cantidad: createDetalleOrdenDto.cantidad,
                    precio: createDetalleOrdenDto.precio,
                },
                include: {
                    pedido: true,
                    producto: true,
                }
            });
            const pedido = await prisma.pedido.findUnique({ where: { id: createDetalleOrdenDto.pedidoId } });
            if (!pedido) {
                throw CustomError.badRequest('El Pedido no existe');
            }

            const producto = await prisma.producto.findUnique({ where: { id: createDetalleOrdenDto.productoId } });
            if (!producto) {
                throw CustomError.badRequest('El Producto no existe');
            }

            console.log('Detalle de Orden creado exitosamente:', newDetalle);
            return DetalleOrden.fromObject(newDetalle);

        } catch (error) {
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;
            } else if (error instanceof Error) {
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear el detalle de la orden.');
            } else {
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear el detalle de la orden.');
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
                        comentarioDisplay: true, // Trae el comentario de la orden
                        fechaOrdenDisplay: true, // Trae la fecha de la orden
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
                comentarioDisplay: data.pedido?.comentarioDisplay, // Asocia el comentario a todos los detalles
                fechaOrdenDisplay: data.pedido?.fechaOrdenDisplay, // Asocia la fecha a todos los detalles
            })
        );

    }

    async delete(id: number): Promise<void> {
        const detalleExistente = await prisma.detalleOrden.findUnique({
            where: { id: id },
        });

        if (!detalleExistente) {
            throw CustomError.notFound(`No se encontró el detalle de orden con id ${id}.`);
        }

        await prisma.detalleOrden.delete({
            where: { id: detalleExistente.id },
        });
        console.log('Detalle de Orden eliminado exitosamente');
    }

    async getCommonProductsByDeudorId(
        deudorId: number,
        pedidoId: number,
        tiendaId: number,
    ): Promise<any[]> {
        console.log(
            `Obteniendo productos comunes para deudorId: ${deudorId}, pedidoId: ${pedidoId}, tiendaId: ${tiendaId}`
        );
        const pedidosAprobadosYPendientes = await prisma.pedido.findMany({
            where: {
                deudorId,
                tiendaId,
                estadoId: { in: [2, 3, 5, 6] },
            },
            select: { id: true, fechaOrden: true },
        });
        if (pedidosAprobadosYPendientes.length === 0) {
            console.log(
                "No se encontraron pedidos aprobados o pendientes para el deudor en la tienda especificada."
            );
            return [];
        }

        pedidosAprobadosYPendientes.sort(
            (a, b) => new Date(b.fechaOrden).getTime() - new Date(a.fechaOrden).getTime()
        );
        const pedidoIds = pedidosAprobadosYPendientes.map((p) => p.id);
        const productosComunes = await prisma.detalleOrden.groupBy({
            by: ["productoId"],
            where: {
                pedidoId: { in: pedidoIds },
            },
            _max: {
                cantidad: true,
            },
            orderBy: {
                _max: {
                    cantidad: "desc",
                },
            },
            take: 10,
        });
        console.log("Productos comunes agrupados:", productosComunes);
        const detallesPedidosCreados = await Promise.all(
            productosComunes.map(async (detalle) => {
                const producto = await prisma.producto.findUnique({
                    where: { id: detalle.productoId },
                    select: {
                        nombre: true,
                        codigo: true,
                        cantidadDisponible: true,
                    },
                });
                if (!producto) return null;
                const detalleExistente = await prisma.detalleOrden.findFirst({
                    where: {
                        pedidoId: pedidoId,
                        productoId: detalle.productoId,
                    },
                });
                if (detalleExistente) {
                    console.log(
                        `El producto ${producto.nombre} ya está agregado al pedido.`
                    );
                    return {
                        detallePedidoId: detalleExistente.id,
                        productoId: detalle.productoId,
                        nombreProducto: producto.nombre,
                        codigo: producto.codigo,
                        cantidad: detalleExistente.cantidad,
                        cantidadDisponible: producto.cantidadDisponible,
                    };
                }

                const detallePedido = await prisma.detalleOrden.create({
                    data: {
                        pedidoId: pedidoId,
                        productoId: detalle.productoId,
                        cantidad: detalle._max.cantidad ?? 0,
                        precio: 0,
                    },
                });

                console.log(
                    `Detalle de pedido creado: ${detallePedido.id} para producto ${producto.nombre}`
                );

                return {
                    detallePedidoId: detallePedido.id,
                    productoId: detalle.productoId,
                    nombreProducto: producto.nombre,
                    codigo: producto.codigo,
                    cantidad: detallePedido.cantidad,
                    cantidadDisponible: producto.cantidadDisponible,
                };
            })
        );

        return detallesPedidosCreados.filter(Boolean);
    }


    async updatedById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden> {
        const { id, pedidoId, cantidad, fecha_ingreso } = updateDetalleOrdenDto;
        const existingDetalle = await prisma.detalleOrden.findFirst({
            where: {
                id,
                pedidoId
            },
        });
        if (!existingDetalle) {
            throw CustomError.notFound(`No se encontró el detalle de orden con id ${id} y pedidoId ${pedidoId}.`);
        }
        try {
            const updatedDetalle = await prisma.detalleOrden.update({
                where: { id },
                data: {
                    cantidad,
                    fecha_ingreso,
                },
                include: {
                    pedido: true,
                    producto: true,
                },
            });
            console.log('Detalle de Orden actualizado exitosamente:', updatedDetalle);
            return DetalleOrden.fromObject(updatedDetalle);
        } catch (error) {
            if (error instanceof Error) {
                console.error(`Error al actualizar el detalle de orden: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al actualizar el detalle de la orden.');
            } else {
                throw CustomError.internalServer('Error desconocido al actualizar el detalle de la orden.');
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
            include: { detallesPedido: true },
        });


        if (!pedidoAnterior)
            throw CustomError.notFound("No existe un pedido aprobado anterior.");

        if (pedidoAnterior.detallesPedido.length === 0)
            throw CustomError.badRequest("El último pedido no tiene detalles que copiar.");

        await prisma.detalleOrden.createMany({
            data: pedidoAnterior.detallesPedido.map((d) => ({
                pedidoId: pedidoNuevo.id,
                productoId: d.productoId,
                cantidad: d.cantidad,
                precio: d.precio,
            })),
            skipDuplicates: true,
        });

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
                }),
            ),
        };
    }



    async getAllByRoleId(roleId: number): Promise<ConsolidadoPorProducto[]> {
        const detalles = await prisma.detalleOrden.findMany({
            where: { pedido: { estadoId: 5 } },
            include: {
                producto: {
                    select: { nombre: true, codigo: true, cantidadDisponible: true }
                },
                pedido: {
                    select: {
                        fechaOrden: true,
                        deudorId: true,
                        deudor: { select: { nombre: true, correlativo: true } }
                    }
                },
                proveedor: {
                    select: { id: true, nombre: true }
                }
            }
        });

        const map = new Map<string, ConsolidadoPorProducto>();

        for (const raw of detalles) {
            const fecha = raw.pedido.fechaOrden.toISOString();
            const deudorId = raw.pedido.deudorId!;
            const nombreDeudor = raw.pedido.deudor.nombre;
            const nombreCorrelativo = raw.pedido.deudor.correlativo;
            const provId = raw.proveedor?.id;
            const provName = raw.proveedor?.nombre ?? 'Sin proveedores';
            const key = `${raw.productoId}_${deudorId}_${fecha}`;

            const entidad = DetalleOrden.fromObject({
                ...raw,
                nombreProducto: raw.producto.nombre,
                codigo: raw.producto.codigo,
                cantidadDisponible: raw.producto.cantidadDisponible?.toString(),
            });

            if (!map.has(key)) {
                map.set(key, {
                    productoId: raw.productoId,
                    nombreProducto: raw.producto.nombre,
                    codigo: raw.producto.codigo,
                    deudorId,
                    nombreDeudor,
                    nombreCorrelativo,
                    fechaOrden: raw.pedido.fechaOrden,
                    cantidadTotal: entidad.cantidad,
                    items: [entidad],
                    proveedorId: provId ? [provId] : [],
                    proveedoresAsignados: provId
                        ? [{ proveedorId: provId, nombre: provName, cantidad: entidad.cantidad }]
                        : []
                });
            } else {
                const grupo = map.get(key)!;
                grupo.cantidadTotal += entidad.cantidad;
                grupo.items.push(entidad);

                if (provId && !grupo.proveedorId.includes(provId)) {
                    grupo.proveedorId.push(provId);
                }

                if (provId) {
                    const existe = grupo.proveedoresAsignados.find(p => p.proveedorId === provId);
                    if (existe) {
                        existe.cantidad += entidad.cantidad;
                    } else {
                        grupo.proveedoresAsignados.push({
                            proveedorId: provId,
                            nombre: provName,
                            cantidad: entidad.cantidad
                        });
                    }
                }
            }
        }

        return Array.from(map.values());
    }
}
