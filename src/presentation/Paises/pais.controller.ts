import { Request, Response } from 'express';

import { CustomError } from '../../domain/errors';
import { CreatePaisDto } from '../../domain/dtos/pais/create-pais';
import { UpdatePaisDto } from '../../domain/dtos/pais/update.pais';
import { PaisRepository } from '../../domain/repositories/pais.repository';
import { Pais } from '../../domain/entities/pais.entity';
import { GetAllPaisCase } from '../case-use/Pais/get-pais';
import { CreatePaisCase } from '../case-use/Pais/create-pais';
import { UpdatedPaisCase } from '../case-use/Pais/update-pais';
import { DeletePaisCase } from '../case-use/Pais/delete-pais';
import { UpdateEstadoPaisCase } from '../case-use/Pais/state-pais';

export class PaisController {

    constructor(
        private readonly paisRepository: PaisRepository){}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }


    public getAll = async (req: Request, res: Response) => {
        new GetAllPaisCase(this.paisRepository)
            .execute()
            .then(Pais => res.json(Pais))
            .catch(error => this.handleError(error, res));
    }

    
    public create = async (req: Request, res: Response) => {
        const [error, createPaisDto] = CreatePaisDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreatePaisCase(this.paisRepository)
                .execute(createPaisDto!)
                .then(() => res.status(201).json({ message: 'Pais creado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    
    public updatePaisById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updatePaisDto] = UpdatePaisDto.create({ ...req.body, id: Number(id) });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }
    
        try {
            new UpdatedPaisCase(this.paisRepository)
                .execute(updatePaisDto!)
                .then(() => res.status(200).json({ message: 'Pais actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;
    
        try {
            new DeletePaisCase(this.paisRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Pais eliminado exitosamente' }))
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

    public updateEstadoPaisById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { isActive } = req.body;
        const [error, updatePaisDto] = UpdatePaisDto.create({ id: Number(id), isActive });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateEstadoPaisCase(this.paisRepository)
                .execute(updatePaisDto!)
                .then(() => res.status(200).json({ message: 'Estado del Pais actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

}