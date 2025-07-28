import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors';
import { PedidosRepository } from '../../../domain/repositories/pedidos.repository';
import { GetAllPedidosCase } from '../../../domain/use-case/pedido/get-pedido';
import { CreatePedidosDto } from '../../../domain/dtos/Pedidos/create-pedido';
import { CreatePedidosCase } from '../../../domain/use-case/pedido/create-pedido';
import { DeletePedidosCase } from '../../../domain/use-case/pedido/delete-pedido';
import { UpdateEstadoPedidosCase } from '../../../domain/use-case/pedido/state-pedido';
import { UpdatePedidosDto } from '../../../domain/dtos/Pedidos/update.pedidos';
import { UpdateFechaOrdenCase } from '../../../domain/use-case/pedido/update-fecha';
import { UpdateActivacionPedidoCase } from '../../../domain/use-case/pedido/updateActivacionPedido';


export class PedidosController {

    constructor(
        private readonly pedidosRepository: PedidosRepository) { }

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }


    public getAll = async (req: Request, res: Response) => {
        new GetAllPedidosCase(this.pedidosRepository)
            .execute()
            .then(pedidos => res.json(pedidos))
            .catch(error => this.handleError(error, res));
    }

    public getByEstadoId = async (req: Request, res: Response) => {
        const { estadoId } = req.params;
        try {
            const pedidos = await this.pedidosRepository.getByEstadoId(Number(estadoId));
            if (pedidos.length === 0) {
                return res.status(404).json({ message: 'No se encontraron pedidos con el estado especificado' });
            }
            res.json(pedidos);
        } catch (error) {
            console.error('Error al obtener pedidos por estado:', error);
            this.handleError(error, res);
        }
    }


    public create = async (req: Request, res: Response) => {
        const [error, createPedidosDto] = CreatePedidosDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }
        try {
            new CreatePedidosCase(this.pedidosRepository)
                .execute(createPedidosDto!)
                // .then(() => res.status(201).json({ message: 'Pedido creado exitosamente' }))
                .then((nuevoPedido) => res.status(201).json(nuevoPedido))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };



    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            new DeletePedidosCase(this.pedidosRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Pedido eliminado exitosamente' }))
                .catch((error) => {
                    if (error instanceof CustomError) {
                        return res.status(error.statusCode).json({ error: error.message });
                    }
                    this.handleError(error, res);
                });
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public updateEstadoPedidosById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estadoId, comentarioDisplay, fechaOrdenDisplay, comentario } = req.body;
        const [error, updatePedidosDto] = UpdatePedidosDto.create({ id: Number(id), estadoId, comentarioDisplay, fechaOrdenDisplay, comentario });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateEstadoPedidosCase(this.pedidosRepository)
                .execute(updatePedidosDto!)
                .then(() => res.status(200).json({ message: 'Estado del Pedido actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public updateFechaOrden = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { fechaOrden, comentario } = req.body;

        console.log('ID recibido:', id);
        console.log('Fecha recibida en el controlador:', fechaOrden);

        try {
            // Validar formato de fecha dd/MM/yyyy
            if (!/^\d{2}\/\d{2}\/\d{4}$/.test(fechaOrden)) {
                return res.status(400).json({
                    message: 'Formato de fecha inválido. Use dd/MM/yyyy'
                });
            }

            const [error, updatePedidosDto] = UpdatePedidosDto.create({
                id: Number(id),
                fechaOrden,
                comentario
            });

            if (error) {
                console.log('Error:', error);
                return res.status(400).json({ message: error });
            }

            await new UpdateFechaOrdenCase(this.pedidosRepository)
                .execute(updatePedidosDto!);

            return res.status(200).json({
                message: 'Fecha de orden actualizada exitosamente'
            });
        } catch (error) {
            console.error('Error inesperado:', error);
            return this.handleError(error, res);
        }
    };


    public updateActivacionById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { isActive } = req.body;
        const [error, dto] = UpdatePedidosDto.create({ id: Number(id), isActive });
        if (error) return res.status(400).json({ message: error });

        try {
            await new UpdateActivacionPedidoCase(this.pedidosRepository).execute(dto!);
            res.status(200).json({ message: 'Activación del pedido actualizada' });
        } catch (err) {
            this.handleError(err, res);
        };
    }
}
