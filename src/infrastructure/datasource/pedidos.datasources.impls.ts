import { Pedido } from "../../domain/entities/pedido.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreatePedidosDto } from "../../domain/dtos/Pedidos/create-pedido";
import { PedidosDatasource } from "../../domain/datasources/pedidos.datasource";
import { UpdatePedidosDto } from "../../domain/dtos/Pedidos/update.pedidos";


export class PedidosDataSourceImpl implements PedidosDatasource {

    async create(createPedidosDto: CreatePedidosDto): Promise<Pedido> {
        try {
            // Crear el pedido
            const newDoc = await prisma.pedido.create({
                data: {
                    ciudadId: createPedidosDto.ciudadId,
                    deudorId: createPedidosDto.deudorId,
                    tiendaId: createPedidosDto.tiendaId,
                    usuarioId: createPedidosDto.usuarioId,
                    estadoId: createPedidosDto.estadoId,
                    // isActive: createdPedidosDto.isActive,
                    creadoEl: new Date(),
                    fechaOrden: createPedidosDto.fechaOrden ?? new Date(),
                    actualizadoEl: new Date()
                }
            });

            console.log('Pedido creado exitosamente:', newDoc);
            return Pedido.fromObject(newDoc);

        } catch (error) {
            // Manejo de errores
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;
            } else if (error instanceof Error) {
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear el pedido.');
            } else {
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear el pedido.');
            }
        }
    }


    async getAll(): Promise<Pedido[]> {
        const pedidosDB = await prisma.pedido.findMany({
            include: {
                ciudad: {
                    select: { nombre: true },  // Solo seleccionamos el nombre de la ciudad
                },
                deudor: {
                    select: {
                        correlativo: true,
                        nombre: true, 
                    }
                },
                tienda: {
                    select: { nombre: true },  // Solo seleccionamos el nombre de la tienda
                },
                usuario: {
                    select: { nombre: true }  // Seleccionamos el nombre del usuario
                }
            },
            orderBy: { creadoEl: 'desc' },  // Ordenar por la fecha de creación
            take: 10,  // Limitar a 10 resultados
            skip: 0,  // No saltar resultados (para paginación)
        });
    
        // Crear una instancia de Pedido solo con los nombres que necesitamos
        return pedidosDB.map(data => Pedido.fromObject({
            ...data,
            nombreCiudad: data.ciudad?.nombre,  // Extraemos el nombre de la ciudad
            nombreDeu: data.deudor?.nombre,     // Extraemos el nombre del deudor
            nombreTienda: data.tienda?.nombre,  // Extraemos el nombre de la tienda
            nombreCorrelativo: data.deudor.correlativo,
            nombreUsuario: data.usuario?.nombre  // Extraemos el nombre del usuario
        }));
    }
    

    async getById(id: number): Promise<Pedido> {
        const getOneData = await prisma.pedido.findFirst({
            where: { id, },
            include: {
                ciudad: { select: { nombre: true } },
                deudor: { select: { nombre: true } },
                tienda: { select: { nombre: true } }
            }
        });

        if (!getOneData) throw CustomError.badRequest('Pedido no encontrado o no existe en la DB');

        return Pedido.fromObject(getOneData);
    }

    async delete(id: number): Promise<void> {
        await prisma.pedido.delete({ where: { id } });
        console.log('Pedido eliminado exitosamente');
    }


    async updateFecha(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const { id, fechaOrden } = updatePedidosDto;
        
        console.log('Fecha recibida:', fechaOrden); // Para debugging
      
        // Convertir la fecha de formato "dd/MM/yyyy" a objeto Date
        let fechaOrdenActualizada: Date;
        
        if (typeof fechaOrden === 'string') {
          const [dia, mes, anio] = fechaOrden.split('/').map(Number);
          if (!dia || !mes || !anio) {
            throw new CustomError(400, 'Formato de fecha inválido. Use dd/MM/yyyy');
          }
          fechaOrdenActualizada = new Date(anio, mes - 1, dia);
          // Establecer la hora a medianoche
          fechaOrdenActualizada.setHours(0, 0, 0, 0);
        } else {
          throw new CustomError(400, 'La fecha debe ser una cadena en formato dd/MM/yyyy');
        }
      
        console.log('Fecha convertida:', fechaOrdenActualizada); // Para debugging
      
        const updatedDoc = await prisma.pedido.update({
          where: { id },
          data: {
            fechaOrden: fechaOrdenActualizada
          }
        });
      
        return Pedido.fromObject(updatedDoc);
      }

      async updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const { id } = updatePedidosDto;  // Campos según la entidad

        const cleanUpdateData: any = {};
        Object.keys(updatePedidosDto).forEach(key => {
            const keyTyped = key as keyof typeof updatePedidosDto;
            if (updatePedidosDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updatePedidosDto[keyTyped];
            }
        });

        console.log('Datos a actualizar en la DB:', cleanUpdateData);

        const updatedDoc = await prisma.pedido.update({
            where: { id },  // Actualiza por el id del pedido
            data: cleanUpdateData,
        });

        return Pedido.fromObject(updatedDoc);
    }



}
