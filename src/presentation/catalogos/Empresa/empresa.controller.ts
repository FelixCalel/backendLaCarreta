import { Request, Response } from 'express';
import { CustomError } from "../../../domain/errors/custom.error";
import { EmpresaRepository } from "../../../domain/repositories/empresa.repository";
import { GetAllEmpresaCase } from "../../../domain/use-case/empresa/get-empresas";
import { CreateEmpresaDto } from '../../../domain/dtos/empresas/crear-empresa.dto';
import { CreateEmpresaCase } from '../../../domain/use-case/empresa/create-empresa';
import { UpdateEmpresaDto } from '../../../domain/dtos/empresas/update-empresa.dto';
import { UpdateEmpresaCase } from '../../../domain/use-case/empresa/update-empresas';
import { DeleteEmpresaCase } from '../../../domain/use-case/empresa/delete-empresa';
import { UpdateEstadoEmpresaCase } from '../../../domain/use-case/empresa/state-empresa';
import { logger } from '../../../config/logger';


export class EmpresaController {

    constructor(
        private readonly empresaRepository: EmpresaRepository) { }

    private handleError = (error: unknown, res: Response) => {
        logger.error('Error en EmpresaController: %s', error);
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }


    public getAll = async (req: Request, res: Response) => {
        new GetAllEmpresaCase(this.empresaRepository)
            .execute()
            .then(empresas => res.json(empresas))
            .catch(error => this.handleError(error, res));
    }


    public create = async (req: Request, res: Response) => {
        const [error, createEmpresaDto] = CreateEmpresaDto.create(req.body);
        if (error) {
            logger.error('Error en create: %s', error);
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreateEmpresaCase(this.empresaRepository)
                .execute(createEmpresaDto!)
                .then(() => res.status(201).json({ message: 'Empresa creada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public updateEmpresaById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updateEmpresaDto] = UpdateEmpresaDto.create({ ...req.body, id: Number(id) });
        if (error) {
            logger.error('Error al actualizar: %s', error);
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateEmpresaCase(this.empresaRepository)
                .execute(updateEmpresaDto!)
                .then(() => res.status(200).json({ message: 'Empresa actualizada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            new DeleteEmpresaCase(this.empresaRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Empresa eliminada exitosamente' }))
                .catch((error) => {
                    if (error instanceof CustomError) {
                        logger.error('Error al borrar: %s', error);
                        return res.status(error.statusCode).json({ error: error.message });
                    }
                    this.handleError(error, res);
                });
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public updateEstadoEmpresaById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estaActivo } = req.body; // Cambiado de isActive a estaActivo
        const [error, updateEmpresaDto] = UpdateEmpresaDto.create({ id: Number(id), estaActivo });
        if (error) {
            logger.error('Error al actualizar por empresa: %s', error);
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateEstadoEmpresaCase(this.empresaRepository)
                .execute(updateEmpresaDto!)
                .then(() => res.status(200).json({ message: 'Estado de la Empresa actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

}
