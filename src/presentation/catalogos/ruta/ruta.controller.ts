import { Request, Response } from 'express';
import { RutaRepository } from '../../../domain/repositories/ruta.repository';
import { CustomError } from '../../../domain/errors/custom.error';
import { GetAllRutaCase } from '../../../domain/use-case/ruta/get-ruta';
import { CreateRutaDto } from '../../../domain/dtos/ruta/crear-ruta.dto';
import { CreateRutaCase } from '../../../domain/use-case/ruta/create-ruta';
import { UpdateRutaDto } from '../../../domain/dtos/ruta/update-ruta.dto';
import { UpdateRutaCase } from '../../../domain/use-case/ruta/update-ruta';
import { DeleteRutaCase } from '../../../domain/use-case/ruta/delete-ruta';
import { UpdateEstadoRutaCase } from '../../../domain/use-case/ruta/state-ruta';


export class RutaController {

    constructor(
        private readonly rutaRepository: RutaRepository) {}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }

    public getAll = async (req: Request, res: Response) => {
        new GetAllRutaCase(this.rutaRepository)
            .execute()
            .then(rutas => res.json(rutas))
            .catch(error => this.handleError(error, res));
    }

    public create = async (req: Request, res: Response) => {
        const [error, createRutaDto] = CreateRutaDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreateRutaCase(this.rutaRepository)
                .execute(createRutaDto!)
                .then(() => res.status(201).json({ message: 'Ruta creada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public updateRutaById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updateRutaDto] = UpdateRutaDto.create({ ...req.body, id: Number(id) });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateRutaCase(this.rutaRepository)
                .execute(updateRutaDto!)
                .then(() => res.status(200).json({ message: 'Ruta actualizada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            new DeleteRutaCase(this.rutaRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Ruta eliminada exitosamente' }))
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

    public updateEstadoRutaById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estaActivo } = req.body;
        const [error, updateRutaDto] = UpdateRutaDto.create({ id: Number(id), estaActivo });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateEstadoRutaCase(this.rutaRepository)
                .execute(updateRutaDto!)
                .then(() => res.status(200).json({ message: 'Estado de la Ruta actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
}
