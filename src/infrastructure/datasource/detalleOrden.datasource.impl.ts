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
// Obtener todos los Detalles de Orden
async getAll(): Promise<DetalleOrden[]> {
    const detallesOrdenDB = await prisma.detalleOrden.findMany({
        include: {
            producto: true,
        },
        take: 10,  
        skip: 0, 
    });
    return detallesOrdenDB.map(data => DetalleOrden.fromObject(data));
}


    // Actualizar un Detalle de Orden por ID
    // async updatedById(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden> {
    //     const { id, pedidoId, productoId, cantidad, precio } = updateDetalleOrdenDto;

    //     const cleanUpdateData: any = {};
    //     Object.keys(updateDetalleOrdenDto).forEach(key => {
    //         const keyTyped = key as keyof typeof updateDetalleOrdenDto;
    //         if (updateDetalleOrdenDto[keyTyped] !== undefined) {
    //             cleanUpdateData[keyTyped] = updateDetalleOrdenDto[keyTyped];
    //         }
    //     });

    //     console.log('Datos a actualizar en la DB:', cleanUpdateData);

    //     const updatedDetalle = await prisma.detalleOrden.update({
    //         where: { id },
    //         data: cleanUpdateData,
    //         include: {
    //             pedido: true,
    //             producto: true
    //         }
    //     });

    //     return DetalleOrden.fromObject(updatedDetalle);
    // }

    async getByPedidoId(pedidoId: number): Promise<DetalleOrden[]> {
        const detallesOrdenDB = await prisma.detalleOrden.findMany({
          where: { pedidoId }, // Filtrar por pedidoId
          include: {
            producto: true,  // Incluir los detalles del producto
          },
        });
    
        if (!detallesOrdenDB || detallesOrdenDB.length === 0) {
          throw CustomError.notFound('No se encontraron detalles para este pedido');
        }
    
        return detallesOrdenDB.map(data => DetalleOrden.fromObject(data));
      }

    // Eliminar un Detalle de Orden por ID
    async delete(id: number): Promise<void> {
        await prisma.detalleOrden.delete({ where: { id } });
        console.log('Detalle de Orden eliminado exitosamente');
    }


    async getCommonProductsByUserId(usuarioId: number, pedidoId: number): Promise<any[]> {
        console.log(`Obteniendo productos comunes para usuarioId: ${usuarioId} y creando detalles para pedidoId: ${pedidoId}`);
    
        // 1. Obtener todos los pedidos del usuario
        const pedidosUsuario = await prisma.pedido.findMany({
            where: { usuarioId },
            select: { id: true },
        });
    
        const pedidoIds = pedidosUsuario.map(p => p.id);
    
        if (pedidoIds.length === 0) {
            console.log("No se encontraron pedidos para el usuario.");
            return [];
        }
    
        // 2. Realizar el groupBy en detalleOrden
        const productosComunes = await prisma.detalleOrden.groupBy({
            by: ['productoId'],
            where: {
                pedidoId: { in: pedidoIds },
            },
            _sum: {
                cantidad: true,
            },
            orderBy: {
                _sum: {
                    cantidad: 'desc',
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
                    console.log(`El producto ${producto.nombre} ya está agregado al pedido.`);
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
                        cantidad: detalle._sum.cantidad || 0,
                        precio: 0,
                    },
                });
    
                console.log(`Detalle de pedido creado: ${detallePedido.id} para producto ${producto.nombre}`);
    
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
    const { id, pedidoId, productoId, cantidad, precio } = updateDetalleOrdenDto;

    // Verifica que el detalle de orden exista antes de intentar actualizarlo
    const existingDetalle = await prisma.detalleOrden.findUnique({ where: { id } });
    if (!existingDetalle) {
        throw CustomError.notFound(`El detalle de orden con id ${id} no existe.`);
    }

    // Construye un objeto limpio solo con los campos a actualizar
    const cleanUpdateData: Partial<UpdateDetalleOrdenDto> = {};
    if (pedidoId !== undefined) cleanUpdateData.pedidoId = pedidoId;
    if (productoId !== undefined) cleanUpdateData.productoId = productoId;
    if (cantidad !== undefined) cleanUpdateData.cantidad = cantidad;
    if (precio !== undefined) cleanUpdateData.precio = precio;

    try {
        console.log('Datos a actualizar en la DB:', cleanUpdateData);

        // Actualiza el detalle de orden
        const updatedDetalle = await prisma.detalleOrden.update({
            where: { id },
            data: cleanUpdateData,
            include: {
                pedido: true,
                producto: true
            }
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
