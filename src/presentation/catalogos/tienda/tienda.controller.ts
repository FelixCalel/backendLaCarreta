import { Request, Response } from 'express';
import { TiendaRepository } from '../../../domain/repositories/tienda.repository';
import { CustomError } from '../../../domain/errors/custom.error';
import { GetAllTiendaCase } from '../../../domain/use-case/tienda/get-tienda';
import { CreateTiendaDto } from '../../../domain/dtos/tienda/crear-tienda.dto';
import { CreateTiendaCase } from '../../../domain/use-case/tienda/create-tienda';
import { UpdateTiendaDto } from '../../../domain/dtos/tienda/update-tienda.dto';
import { UpdateTiendaCase } from '../../../domain/use-case/tienda/update-tienda';
import { DeleteTiendaCase } from '../../../domain/use-case/tienda/delete-tienda';
import { UpdateEstadoTiendaCase } from '../../../domain/use-case/tienda/state-tienda';


export class TiendaController {

    constructor(
        private readonly tiendaRepository: TiendaRepository){}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }


    public getAll = async (req: Request, res: Response) => {
        new GetAllTiendaCase(this.tiendaRepository)
            .execute()
            .then(tiendas => res.json(tiendas))
            .catch(error => this.handleError(error, res));
    }

    
    public create = async (req: Request, res: Response) => {
        const [error, createTiendaDto] = CreateTiendaDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreateTiendaCase(this.tiendaRepository)
                .execute(createTiendaDto!)
                .then(() => res.status(201).json({ message: 'Tienda creada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    
    public updateTiendaById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updateTiendaDto] = UpdateTiendaDto.create({ ...req.body, id: Number(id) });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }
    
        try {
            new UpdateTiendaCase(this.tiendaRepository)
                .execute(updateTiendaDto!)
                .then(() => res.status(200).json({ message: 'Tienda actualizada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;
    
        try {
            new DeleteTiendaCase(this.tiendaRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Tienda eliminada exitosamente' }))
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

    public updateEstadoTiendaById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estaActivo } = req.body; // Cambiado de isActive a estaActivo
        const [error, updateTiendaDto] = UpdateTiendaDto.create({ id: Number(id), estaActivo });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateEstadoTiendaCase(this.tiendaRepository)
                .execute(updateTiendaDto!)
                .then(() => res.status(200).json({ message: 'Estado de la Tienda actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

        // Obtener tiendas por rutaId
        public getByRuta = async (req: Request, res: Response) => {
            const { rutaId } = req.params;
            try {
                const tiendas = await this.tiendaRepository.getByRuta(Number(rutaId));
                res.status(200).json(tiendas);
            } catch (error) {
                this.handleError(error, res);
            }
        };
    
        // Obtener tiendas por paisId
        public getByPais = async (req: Request, res: Response) => {
            const { paisId } = req.params;
            try {
                const tiendas = await this.tiendaRepository.getByPais(Number(paisId));
                res.status(200).json(tiendas);
            } catch (error) {
                this.handleError(error, res);
            }
        };


        

}
