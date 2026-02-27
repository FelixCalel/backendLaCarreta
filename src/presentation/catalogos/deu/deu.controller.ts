import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors';
import { DeuRepository } from '../../../domain/repositories/deu.repository';
import { CreateDeuDto } from '../../../domain/dtos/deu/crear-deu.dto';
import { FindOneDeuDto } from '../../../domain/dtos/deu/buscar-deu.dto';
import { CreateDeuCase, GetAllDeuActivesCase, GetAllDeuCase, GetOneDeuCase } from '../../../domain/use-case/deu';
import { UpdateDeuDto } from '../../../domain/dtos/deu/update-deu.dto';
import { UpdateDeuCase } from '../../../domain/use-case/deu/update-deu';
import { DeleteDeuCase } from '../../../domain/use-case/deu/delete-deu';
import { GetAllInactivosDeuCase } from '../../../domain/use-case/deu/inactivos-deu';
import { GetOneDeuByCorrelativoOrNombreCase } from '../../../domain/use-case/deu/buscar-deuNombre.Correlativo';
import { GetPaginatedDeuCase } from '../../../domain/use-case/deu/get-paginated-deu';
import { FindDeuByCorrelativoOrNombreDto } from '../../../domain/dtos/deu/search-deu.dto';

export class DeuController {
    constructor(private readonly deuRepository: DeuRepository) { }

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }

    public getAll = async (req: Request, res: Response) => {
        const { ciudadId, empresaId, paisId } = req.query;

        //console.log("Filtros recibidos:", { ciudadId, empresaId, paisId });

        new GetAllDeuCase(this.deuRepository)
            .execute()
            .then(deus => res.json(deus))
            .catch(error => this.handleError(error, res));
    }


    public findById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, findOneDeuDto] = FindOneDeuDto.findOne({ id: Number(id) });
        if (error) return res.status(400).json({ error });

        new GetOneDeuCase(this.deuRepository)
            .execute(findOneDeuDto!)
            .then(data => res.json(data))
            .catch(error => this.handleError(error, res));
    };


    public create = async (req: Request, res: Response) => {
        const [error, createDeuDto] = CreateDeuDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreateDeuCase(this.deuRepository)
                .execute(createDeuDto!)
                .then(() => res.status(201).json({ message: 'Deu creado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    public updateDeuById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updateDeuDto] = UpdateDeuDto.create({ ...req.body, id: Number(id) });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new UpdateDeuCase(this.deuRepository)
                .execute(updateDeuDto!)
                .then(() => res.status(200).json({ message: 'Deu actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };


    public deleteDeuById = async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            new DeleteDeuCase(this.deuRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Deu eliminado exitosamente' }))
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

    public getAllActives = async (req: Request, res: Response) => {
        try {
            new GetAllDeuActivesCase(this.deuRepository)
                .execute()
                .then(roles => res.json(roles))
                .catch(error => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public getAllInactive = async (req: Request, res: Response) => {
        try {
            new GetAllInactivosDeuCase(this.deuRepository)
                .execute()
                .then((deus) => res.json(deus))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public findByCorrelativoOrNombre = async (req: Request, res: Response) => {
        const { correlativo, nombre } = req.query;

        const [error, findDeuDto] = FindDeuByCorrelativoOrNombreDto.create({
            correlativo: correlativo as string,
            nombre: nombre as string
        });

        if (error) {
            return res.status(400).json({ error });
        }

        try {
            const results = await new GetOneDeuByCorrelativoOrNombreCase(this.deuRepository)
                .execute(findDeuDto!);

            return res.json(results);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public getPaginated = async (req: Request, res: Response) => {
        const { page = 1, limit = 10 } = req.query;

        try {
            const results = await new GetPaginatedDeuCase(this.deuRepository)
                .execute(Number(page), Number(limit));

            return res.json(results);
        } catch (error) {
            this.handleError(error, res);
        }
    };
}