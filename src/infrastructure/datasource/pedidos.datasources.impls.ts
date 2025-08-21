import { Pedido } from "../../domain/entities/pedido.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreatePedidosDto } from "../../domain/dtos/Pedidos/create-pedido";
import { PedidosDatasource } from "../../domain/datasources/pedidos.datasource";
import { UpdatePedidosDto } from "../../domain/dtos/Pedidos/update.pedidos";
import { Prisma } from "@prisma/client";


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
                    comentarioDisplay: createPedidosDto.comentarioDisplay ?? null,
                    creadoEl: new Date(),
                    fechaOrden: createPedidosDto.fechaOrden ?? new Date(),
                    fechaOrdenDisplay: createPedidosDto.fechaOrdenDisplay ?? new Date(),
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

        console.log("Pedido obtenido desde la base de datos:", getOneData);

        return Pedido.fromObject(getOneData);
    }


    async delete(id: number): Promise<void> {
        await prisma.pedido.delete({ where: { id } });
        console.log('Pedido eliminado exitosamente');
    }


    async updateFecha(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const {
            id,
            fechaOrden,
            fechaOrdenDisplay,
            comentario,
            comentarioDisplay,
        } = updatePedidosDto;

        const parseFechaDDMMYYYY = (valor: string, campo: string): Date => {
            const [dia, mes, anio] = valor.split('/').map(Number);
            if (!dia || !mes || !anio) {
                throw new CustomError(
                    400,
                    `Formato de fecha inválido para ${campo}. Use dd/MM/yyyy`,
                );
            }
            return new Date(anio, mes - 1, dia);
        };

        const data: Prisma.PedidoUpdateInput = {};

        if (fechaOrden !== undefined) {
            if (typeof fechaOrden !== 'string') {
                throw new CustomError(
                    400,
                    'fechaOrden debe ser una cadena con formato dd/MM/yyyy',
                );
            }
            data.fechaOrden = parseFechaDDMMYYYY(fechaOrden, 'fechaOrden');
        }

        if (fechaOrdenDisplay !== undefined) {
            if (typeof fechaOrdenDisplay !== 'string') {
                throw new CustomError(
                    400,
                    'fechaOrdenDisplay debe ser una cadena con formato dd/MM/yyyy',
                );
            }
            data.fechaOrdenDisplay = parseFechaDDMMYYYY(
                fechaOrdenDisplay,
                'fechaOrdenDisplay',
            );
        }

        if (comentario !== undefined) data.comentario = comentario;
        if (comentarioDisplay !== undefined) data.comentarioDisplay = comentarioDisplay;

        if (Object.keys(data).length === 0) {
            throw new CustomError(
                400,
                'No se enviaron campos válidos para actualizar en updateFecha()',
            );
        }

        const updatedDoc = await prisma.pedido.update({
            where: { id },
            data,
        });

        return Pedido.fromObject(updatedDoc);
    }


    async updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const { id } = updatePedidosDto;

        const cleanUpdateData: any = {};
        Object.keys(updatePedidosDto).forEach((key) => {
            const value = updatePedidosDto[key as keyof typeof updatePedidosDto];

            if (value === undefined) return;

            if (key === 'fechaOrdenDisplay' && typeof value === 'string') {
                cleanUpdateData[key] = new Date(value + 'T00:00:00');
            } else {
                cleanUpdateData[key] = value;
            }
        });

        console.log('Datos a actualizar en la DB:', cleanUpdateData);

        const updatedDoc = await prisma.pedido.update({
            where: { id },
            data: cleanUpdateData,
        });

        return Pedido.fromObject(updatedDoc);
    }


}
