import { Request, Response } from 'express';
import { CustomError } from '../../domain/errors';
import { CreatePedidosDto } from '../../domain/dtos/pedidos/create-pedidos';
import { UpdatePedidosDto } from '../../domain/dtos/pedidos/update.pedidos';
import { PedidosRepository } from '../../domain/repositories/pedidos.repository';
import { GetAllPedidosCase } from '../case-use/Pedidos/get-pedidos';
import { CreatePedidosCase } from '../case-use/Pedidos/create-pedidos';
import { UpdatedPedidosCase } from '../case-use/Pedidos/update-pedidos';
import { DeletePedidosCase } from '../case-use/Pedidos/delete-pedidos';
import { UpdateEstadoPedidosCase } from '../case-use/Pedidos/state-pedidos';

export class PedidosController {

    constructor(
        private readonly pedidosRepository: PedidosRepository){}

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

    
    public create = async (req: Request, res: Response) => {
        const [error, createPedidosDto] = CreatePedidosDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreatePedidosCase(this.pedidosRepository)
                .execute(createPedidosDto!)
                .then(() => res.status(201).json({ message: 'Pedido creado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    
    public updatePedidosById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updatePedidosDto] = UpdatePedidosDto.create({ ...req.body, id: Number(id) });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }
    
        try {
            new UpdatedPedidosCase(this.pedidosRepository)
                .execute(updatePedidosDto!)
                .then(() => res.status(200).json({ message: 'Pedido actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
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
        const { estaActivo } = req.body; // Cambiado de isActive a estaActivo
        const [error, updatePedidosDto] = UpdatePedidosDto.create({ id: Number(id), estaActivo });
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

}
