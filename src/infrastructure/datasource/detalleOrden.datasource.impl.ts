import { prisma } from "../../data/postgres";
import { DetalleOrdenDatasource } from "../../domain/datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../domain/dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../domain/entities/DetalleOrden.entity";
import { CustomError } from "../../domain/errors/custom.error";


export class DetalleOrdenDataSourceImpl implements DetalleOrdenDatasource {

    // Crear un nuevo Detalle de Orden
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

    // Obtener todos los Detalles de Orden
    async getAll(): Promise<DetalleOrden[]> {
        const detallesOrdenDB = await prisma.detalleOrden.findMany({
            include: {
                producto: { // Incluye los detalles del producto
                    select: {
                        nombre: true,
                        codigo: true,
                        cantidadDisponible: true,
                    },
                },
                pedido: { // Incluye los detalles del pedido
                    select: {
                        deudorId: true,
                        tiendaId: true,
                    },
                },
            },
        });
    
        // Transformar los datos para incluir los campos adicionales
        return detallesOrdenDB.map((data) => {
            const detalle = DetalleOrden.fromObject({
                ...data,
                nombreProducto: data.producto?.nombre, // Nombre del producto
                codigo: data.producto?.codigo, // Código del producto
                cantidadDisponible: data.producto?.cantidadDisponible?.toString(), // Cantidad disponible como string
                deudorId: data.pedido?.deudorId ?? null, // Deudor ID
                tiendaId: data.pedido?.tiendaId ?? null, // Tienda ID
            });
    
            return detalle;
        });
    }
    

    async getByPedidoId(pedidoId: number): Promise<DetalleOrden[]> {
        const detallesOrdenDB = await prisma.detalleOrden.findMany({
            where: { pedidoId }, // Filtrar por pedidoId
            include: {
                producto: {
                    select: {
                        nombre: true,
                        codigo: true,
                    },
                },
                pedido: {
                    select: {
                        id: true,
                        deudorId: true,
                        tiendaId: true,
                        deudor: {
                            select: {
                                nombre: true,
                            },
                        },
                        tienda: {
                            select: {
                                nombre: true,
                            },
                        },
                    },
                },
            },
        });
    
        if (!detallesOrdenDB || detallesOrdenDB.length === 0) {
            throw CustomError.notFound('No se encontraron detalles para este pedido');
        }
    
        return detallesOrdenDB.map((data) =>
            DetalleOrden.fromObject({
                ...data,
                nombreProducto: data.producto?.nombre,
                codigo: data.producto?.codigo,
                nombreDeudor: data.pedido?.deudor?.nombre || "N/A",
                nombreTienda: data.pedido?.tienda?.nombre || "N/A",
            })
        );
    }
    
    
    // Eliminar un Detalle de Orden por pedidoId y productoId
    async delete(id: number): Promise<void> {
        // Buscar el detalle de orden por id
        const detalleExistente = await prisma.detalleOrden.findUnique({
            where: { id: id }, // Solo buscar por id
        });

        // Lanzar un error si el detalle no existe
        if (!detalleExistente) {
            throw CustomError.notFound(`No se encontró el detalle de orden con id ${id}.`);
        }

        // Eliminar el detalle usando su id único
        await prisma.detalleOrden.delete({
            where: { id: detalleExistente.id },
        });

        console.log('Detalle de Orden eliminado exitosamente');
    }


    async getCommonProductsByDeudorId(
        deudorId: number,
        pedidoId: number,
        tiendaId: number // Agregar tiendaId como parámetro
    ): Promise<any[]> {
        console.log(
            `Obteniendo productos comunes para deudorId: ${deudorId}, pedidoId: ${pedidoId}, tiendaId: ${tiendaId}`
        );
    
        // 1. Obtener todos los pedidos aprobados y pendientes del deudor en la tienda especificada
        const pedidosAprobadosYPendientes = await prisma.pedido.findMany({
            where: {
                deudorId,
                tiendaId, // Filtrar por tienda
                estadoId: { in: [2, 3] }, // Estados 2 (Pendiente) y 3 (Aprobado)
            },
            select: { id: true, fechaOrden: true },
        });
    
        if (pedidosAprobadosYPendientes.length === 0) {
            console.log(
                "No se encontraron pedidos aprobados o pendientes para el deudor en la tienda especificada."
            );
            return [];
        }
    
        // Ordenar pedidos por fecha de orden descendente
        pedidosAprobadosYPendientes.sort(
            (a, b) => new Date(b.fechaOrden).getTime() - new Date(a.fechaOrden).getTime()
        );
    
        // Obtener los IDs de los pedidos relevantes
        const pedidoIds = pedidosAprobadosYPendientes.map((p) => p.id);
    
        // 2. Agrupar productos comunes de los pedidos filtrados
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
            take: 15,
        });
    
        console.log("Productos comunes agrupados:", productosComunes);
    
        // 3. Crear detalles de pedido asociados al pedidoId especificado si no existen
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
    
                // Verificar si ya existe un detalle para este producto en el pedido actual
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
                        cantidad: detalleExistente.cantidad, // Usar la cantidad ya existente
                        cantidadDisponible: producto.cantidadDisponible,
                    };
                }
    
                // Si no existe, crea el nuevo detalle con la cantidad deseada
                const detallePedido = await prisma.detalleOrden.create({
                    data: {
                        pedidoId: pedidoId,
                        productoId: detalle.productoId,
                        cantidad: detalle._max.cantidad || 0, // Usar la cantidad del último pedido aprobado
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
    
    // Actualizar un Detalle de Orden por ID
    async updatedById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden> {
        const { id, pedidoId, cantidad } = updateDetalleOrdenDto;

        // Verifica que el detalle de orden exista antes de intentar actualizarlo usando solo id y pedidoId
        const existingDetalle = await prisma.detalleOrden.findFirst({
            where: {
                id,         // ID único del detalle
                pedidoId    // ID del pedido asociado
            },
        });

        if (!existingDetalle) {
            throw CustomError.notFound(`No se encontró el detalle de orden con id ${id} y pedidoId ${pedidoId}.`);
        }

        try {
            // Actualiza solo el campo `cantidad` del detalle de orden
            const updatedDetalle = await prisma.detalleOrden.update({
                where: { id },  // Usa el ID del detalle para actualizar
                data: { cantidad }, // Solo actualiza la cantidad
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



}
