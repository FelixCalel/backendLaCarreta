import { Request, Response } from 'express';
import { CustomError } from "../../../domain/errors/custom.error";
import { TipoEstadoRepository } from '../../../domain/repositories/tipoEstado.repository';
import { GetAllTipoEstadoCase } from '../../../domain/use-case/tipoEstado/get-tipoEstado';
import { CreateTipoEstadoDto } from '../../../domain/dtos/tipoEstado/crear-tipoEstado.dto';
import { CreateTipoEstadoCase } from '../../../domain/use-case/tipoEstado/create-tipoEstado';
import { UpdateTipoEstadoDto } from '../../../domain/dtos/tipoEstado/update-tipoEstado.dto';
import { UpdateTipoEstadoCase } from '../../../domain/use-case/tipoEstado/update-tipoEstado';
import { DeleteTipoEstadoCase } from '../../../domain/use-case/tipoEstado/delete-tipoEstado';


export class TipoEstadoController {

    constructor(
        private readonly tipoEstadoRepository: TipoEstadoRepository) {}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }

    public getAll = async (req: Request, res: Response) => {
        new GetAllTipoEstadoCase(this.tipoEstadoRepository)
            .execute()
            .then(tiposEstado => res.json(tiposEstado))
            .catch(error => this.handleError(error, res));
    }

    public create = async (req: Request, res: Response) => {
        const [error, createTipoEstadoDto] = CreateTipoEstadoDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreateTipoEstadoCase(this.tipoEstadoRepository)
                .execute(createTipoEstadoDto!)
                .then(() => res.status(201).json({ message: 'Tipo de Estado creado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public updateTipoEstadoById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updateTipoEstadoDto] = UpdateTipoEstadoDto.create({ ...req.body, id: Number(id) });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateTipoEstadoCase(this.tipoEstadoRepository)
                .execute(updateTipoEstadoDto!)
                .then(() => res.status(200).json({ message: 'Tipo de Estado actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            new DeleteTipoEstadoCase(this.tipoEstadoRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Tipo de Estado eliminado exitosamente' }))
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
