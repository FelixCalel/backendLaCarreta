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

    public getProveedores = async (req: Request, res: Response) => {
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
            const newDetalle = await new CreateDetalleOrdenCase(this.detalleOrdenRepository)
                .execute(createDetalleOrdenDto!);

            // Asegúrate de devolver el objeto completo del nuevo detalle
            res.status(201).json(newDetalle); // Devuelve el nuevo detalle con detallePedidoId
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };


    // Eliminar Detalle de Orden por ID
    public deleteById = async (req: Request, res: Response) => {                                                
        const { id } = req.params; // Ahora solo usa `id`        

        try {
            // Cambia a solo pasar `id` a la función
            await new DeleteDetalleOrdenCase(this.detalleOrdenRepository)
                .execute(Number(id))  // Ahora usa solo `id`
                .then(() => res.status(200).json({ message: 'Detalle de orden eliminado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };


    // Obtener los detalles de un pedido específico por pedidoId
    public getByPedidoId = async (req: Request, res: Response) => {
        const { pedidoId } = req.params;
        try {
            const detallesOrden = await new GetDetallesByPedidoIdCase(this.detalleOrdenRepository).execute(Number(pedidoId));

            if (!detallesOrden || detallesOrden.length === 0) {
                // Si no hay detalles, devolver un array vacío en lugar de un error
                return res.status(200).json([]);
            }

            // Si hay detalles, devolverlos como respuesta
            res.status(200).json(detallesOrden);
        } catch (error) {
            // Manejar errores inesperados
            console.error('Error al obtener los detalles del pedido:', error);
            this.handleError(error, res);
        }
    };


    public getCommonProducts = async (req: Request, res: Response) => {
        const { deudorId, pedidoId, tiendaId } = req.params;
        try {
            const commonProducts = await new GetCommonProductsByUserCase(this.detalleOrdenRepository).execute(Number(deudorId), Number(pedidoId), Number(tiendaId));
            res.json(commonProducts);
        } catch (error) {
            console.error("Error al obtener productos comunes:", error);
            res.status(500).json({ message: "Error al obtener productos comunes." });
        }
    };



    public updateById = async (req: Request, res: Response) => {
        const { id, pedidoId } = req.params;
        const { cantidad } = req.body;

        // Validar datos de entrada usando el DTO
        const [error, updateDetalleOrdenDto] = UpdateDetalleOrdenDto.create({
            id: Number(id),
            pedidoId: Number(pedidoId),
            cantidad: cantidad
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
