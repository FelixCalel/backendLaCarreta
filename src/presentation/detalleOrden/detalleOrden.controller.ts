import { Request, Response } from 'express';
import { CustomError } from "../../domain/errors/custom.error";
import { DetalleOrdenRepository } from '../../domain/repositories/detalleOrden.repository';
import { GetAllDetalleOrdenCase } from '../case-use/detalleOrden/get-detalleOrden';
import { CreateDetalleOrdenDto } from '../../domain/dtos/DetalleOrden/create-detalleOrden.dto';
import { CreateDetalleOrdenCase } from '../case-use/detalleOrden/create-detalleOrden';
import { DeleteDetalleOrdenCase } from '../case-use/detalleOrden/delete-detalleOrden';
import { GetDetallesByPedidoIdCase } from '../case-use/detalleOrden/buscar-detalleOrden';
import { GetCommonProductsByUserCase } from '../case-use/detalleOrden/get-pedidoComun';
import { UpdateDetalleOrdenDto } from '../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto';
import { UpdateDetalleOrdenCase } from '../case-use/detalleOrden/update-detalleOrden';


export class DetalleOrdenController {

    constructor(
        private readonly detalleOrdenRepository: DetalleOrdenRepository) { }

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }

    // Obtener todos los Detalles de Orden
    public getAll = async (req: Request, res: Response) => {
        new GetAllDetalleOrdenCase(this.detalleOrdenRepository)
            .execute()
            .then(detallesOrden => res.json(detallesOrden))
            .catch(error => this.handleError(error, res));
    }

    // Crear un nuevo Detalle de Orden
    public create = async (req: Request, res: Response) => {
        const [error, createDetalleOrdenDto] = CreateDetalleOrdenDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreateDetalleOrdenCase(this.detalleOrdenRepository)
                .execute(createDetalleOrdenDto!)
                .then(() => res.status(201).json({ message: 'Detalle de orden creado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

// Eliminar Detalle de Orden por ID y PedidoID
public deleteById = async (req: Request, res: Response) => {
    const { id, pedidoId } = req.params;

    try {
        new DeleteDetalleOrdenCase(this.detalleOrdenRepository)
            .execute(Number(id), Number(pedidoId))  // Ahora usa `id` y `pedidoId`
            .then(() => res.status(200).json({ message: 'Detalle de orden eliminado exitosamente' }))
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




    // Dentro del archivo DetalleOrdenController

    // Obtener los detalles de un pedido específico por pedidoId
    public getByPedidoId = async (req: Request, res: Response) => {
        const { pedidoId } = req.params;

        try {
            new GetDetallesByPedidoIdCase(this.detalleOrdenRepository)
                .execute(Number(pedidoId))
                .then(detallesOrden => res.json(detallesOrden))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public getCommonProducts = async (req: Request, res: Response) => {
        const { usuarioId, pedidoId } = req.params;
        try {
            const commonProducts = await new GetCommonProductsByUserCase(this.detalleOrdenRepository).execute(Number(usuarioId), Number(pedidoId));
            res.json(commonProducts);
        } catch (error) {
            console.error("Error al obtener productos comunes:", error);
            res.status(500).json({ message: "Error al obtener productos comunes." });
        }
    };
    
    

    public updateById = async (req: Request, res: Response) => {
        const { id, pedidoId } = req.params; // Solo usa id y pedidoId en los params
        const { cantidad } = req.body; // Extrae solo cantidad del body
    
        // Validar datos de entrada usando el DTO
        const [error, updateDetalleOrdenDto] = UpdateDetalleOrdenDto.create({
            id: Number(id),                     // ID único del detalle de orden
            pedidoId: Number(pedidoId),         // ID del pedido asociado
            cantidad: cantidad                   // Solo actualizar la cantidad
        });
    
        if (error || !updateDetalleOrdenDto) {
            return res.status(400).json({ message: error || 'Datos de actualización inválidos' });
        }
    
        try {
            // Ejecuta el caso de uso solo si updateDetalleOrdenDto es válido
            new UpdateDetalleOrdenCase(this.detalleOrdenRepository)
                .execute(updateDetalleOrdenDto)
                .then((updatedDetalle) => res.status(200).json(updatedDetalle))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    
    

}
