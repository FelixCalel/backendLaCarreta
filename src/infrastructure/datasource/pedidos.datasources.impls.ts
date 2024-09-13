import { Pedido } from "../../domain/entities/pedido.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreatePedidosDto } from "../../domain/dtos/Pedidos/create-pais";
import { UpdatePedidosDto } from "../../domain/dtos/pedidos/update.pedidos";
import { PedidosDatasource } from "../../domain/datasources/pedidos.datasource";


export class PedidosDataSourceImpl implements PedidosDatasource {

    async create(createPedidosDto: CreatePedidosDto): Promise<Pedido> {
        try {
            // Verificar si ya existe un pedido con el mismo ID, aunque en este caso no es necesario
            // ya que el ID generalmente es autogenerado, pero puede ser necesario para otros casos
            const existingPedido = await prisma.pedido.findFirst({
                where: {
                    id: createPedidosDto.id
                }
            });

            if (existingPedido) {
                throw CustomError.badRequest(`El pedido con el ID ${createPedidosDto.id} ya existe.`);
            }

            // Crear el pedido
            const newDoc = await prisma.pedido.create({
                data: {
                    ciudadId: createPedidosDto.ciudadId,
                    deudorId: createPedidosDto.deudorId,
                    tiendaId: createPedidosDto.tiendaId,
                    usuarioId: createPedidosDto.usuarioId,
                    estadoId: createPedidosDto.estadoId,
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

    async updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const { id, ciudadId, deudorId, tiendaId, usuarioId, estadoId } = updatePedidosDto;  // Campos según la entidad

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

    async getAll(): Promise<Pedido[]> {
        const pedidosDB = await prisma.pedido.findMany({
            include: {
                ciudad: {
                    select: { nombre: true }
                },
                deudor: {
                    select: { nombre: true }
                },
                tienda: {
                    select: { nombre: true }
                }
            },
            orderBy: { creadoEl: 'desc' },  // Ordena los pedidos por fecha de creación en orden descendente
            take: 10,  // Limita la cantidad de resultados a 10
            skip: 0,  // No saltea resultados (puede ser usado para páginación)
        });
        return pedidosDB.map(data => Pedido.fromObject(data));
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
}
