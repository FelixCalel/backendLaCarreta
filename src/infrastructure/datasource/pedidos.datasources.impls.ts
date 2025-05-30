import { Pedido } from "../../domain/entities/pedido.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreatePedidosDto } from "../../domain/dtos/Pedidos/create-pedido";
import { PedidosDatasource } from "../../domain/datasources/pedidos.datasource";
import { UpdatePedidosDto } from "../../domain/dtos/Pedidos/update.pedidos";


export class PedidosDataSourceImpl implements PedidosDatasource {
    async create(createPedidosDto: CreatePedidosDto): Promise<Pedido> {
        try {
            const newDoc = await prisma.pedido.create({
                data: {
                    ciudadId: createPedidosDto.ciudadId,
                    deudorId: createPedidosDto.deudorId,
                    tiendaId: createPedidosDto.tiendaId,
                    usuarioId: createPedidosDto.usuarioId,
                    estadoId: createPedidosDto.estadoId,
                    comentario: createPedidosDto.comentario ?? "",
                    creadoEl: new Date(),
                    fechaOrden: createPedidosDto.fechaOrden ?? new Date(),
                    actualizadoEl: new Date()
                }
            });

            console.log('Pedido creado exitosamente:', newDoc);
            return Pedido.fromObject(newDoc);

        } catch (error) {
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
                    select: { nombre: true },
                },
                deudor: {
                    select: {
                        correlativo: true,
                        nombre: true,
                    }
                },
                tienda: {
                    select: { nombre: true },
                },
                usuario: {
                    select: {
                        nombre: true,
                        apellido: true,
                    },
                }
            },
            orderBy: { creadoEl: 'desc' },
            //take: 10,
            //skip: 0,
        });

        return pedidosDB.map(data => Pedido.fromObject({
            ...data,
            nombreCiudad: data.ciudad?.nombre,
            nombreDeu: data.deudor?.nombre,
            nombreTienda: data.tienda?.nombre,
            nombreCorrelativo: data.deudor.correlativo,
            nombreUsuario: data.usuario?.nombre,
            apellidoUsuario: data.usuario?.apellido,
        }));
    }

    async getByEstadoId(estadoId: number): Promise<Pedido[]> {
        const pedidosDB = await prisma.pedido.findMany({
            where: { estadoId },
            include: { 
                ciudad: { select: { nombre: true } },
                deudor: { select: { nombre: true, correlativo: true } },
                tienda: { select: { nombre: true } },
                usuario: { select: { nombre: true, apellido: true } }
            },
            orderBy: { creadoEl: 'desc' }
        });
        return pedidosDB.map(data => Pedido.fromObject({
            ...data,
            nombreCiudad: data.ciudad?.nombre,
            nombreDeu: data.deudor?.nombre,
            nombreTienda: data.tienda?.nombre,
            nombreCorrelativo: data.deudor.correlativo,
            nombreUsuario: data.usuario?.nombre,
            apellidoUsuario: data.usuario?.apellido,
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
        const { id, fechaOrden, comentario } = updatePedidosDto;

        console.log('Fecha recibida:', fechaOrden);

        let fechaOrdenActualizada: Date;

        if (typeof fechaOrden === 'string') {
            const [dia, mes, anio] = fechaOrden.split('/').map(Number);
            if (!dia || !mes || !anio) {
                throw new CustomError(400, 'Formato de fecha inválido. Use dd/MM/yyyy');
            }
            fechaOrdenActualizada = new Date(anio, mes - 1, dia);
            //fechaOrdenActualizada.setHours(0, 0, 0, 0);
        } else {
            throw new CustomError(400, 'La fecha debe ser una cadena en formato dd/MM/yyyy');
        }

        console.log('Fecha convertida:', fechaOrdenActualizada);

        const updatedDoc = await prisma.pedido.update({
            where: { id },
            data: {
                fechaOrden: fechaOrdenActualizada,
                ...(comentario != undefined && { comentario }),
            }
        });

        return Pedido.fromObject(updatedDoc);
    }


    async updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const { id } = updatePedidosDto;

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
