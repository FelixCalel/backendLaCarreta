import { Request, Response } from 'express';
import { CustomError } from "../../domain/errors/custom.error";
import { DetalleOrdenRepository } from '../../domain/repositories/detalleOrden.repository';
import { GetAllDetalleOrdenCase } from '../case-use/detalleOrden/get-detalleOrden';
import { CreateDetalleOrdenDto } from '../../domain/dtos/DetalleOrden/create-detalleOrden.dto';
import { CreateDetalleOrdenCase } from '../case-use/detalleOrden/create-detalleOrden';
import { UpdateDetalleOrdenDto } from '../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto';
import { DeleteDetalleOrdenCase } from '../case-use/detalleOrden/delete-detalleOrden';


export class DetalleOrdenController {

    constructor(
        private readonly detalleOrdenRepository: DetalleOrdenRepository){}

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

    // Actualizar Detalle de Orden por ID

    // Eliminar Detalle de Orden por ID
    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;
    
        try {
            new DeleteDetalleOrdenCase(this.detalleOrdenRepository)
                .execute(Number(id))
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
}
