import { Request, Response } from "express";
import { AsignarAMRepositoryImpl } from "../../infrastructure/repositories/asignarAM.repository.impl";
import { CreateAsignarAMDto } from "../../domain/dtos/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../domain/dtos/asignarAreaMesa/update-AM.dto";
import { GetAsignarAM } from "../../domain/use-case/asignarAM/get-asignarAM";
import { GetAsignarAMById } from "../../domain/use-case/asignarAM/get-asignarAMById";
import { CreateAsignarAM } from "../../domain/use-case/asignarAM/create-asignarAM";
import { UpdateAsignarAM } from "../../domain/use-case/asignarAM/update-asignarAM";

export class AsignarAMController {
    constructor(
        private readonly asignarAMRepository: AsignarAMRepositoryImpl
    ) {}

    public getAll = async (req: Request, res: Response) => {
        new GetAsignarAM(this.asignarAMRepository)
            .execute()
            .then(asignarAM => res.status(200).json(asignarAM))
            .catch(error => res.status(400).json({ error: error.message }));
    }

    public getById = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

        new GetAsignarAMById(this.asignarAMRepository)
            .execute(id)
            .then(asignarAM => res.status(200).json(asignarAM))
            .catch(error => res.status(404).json({ error: error.message }));
    }

    public create = async (req: Request, res: Response) => {
        const [error, dto] = CreateAsignarAMDto.create(req.body);
        if (error) return res.status(400).json({ error });

        new CreateAsignarAM(this.asignarAMRepository)
            .execute(dto!)
            .then(asignarAM => res.status(201).json(asignarAM))
            .catch(error => res.status(400).json({ error: error.message }));
    }

    public update = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

        const [error, dto] = UpdateAsignarAMDto.create({ ...req.body, id });
        if (error) return res.status(400).json({ error });

        new UpdateAsignarAM(this.asignarAMRepository)
            .execute(id, dto!)
            .then(asignarAM => res.status(200).json(asignarAM))
            .catch(error => res.status(400).json({ error: error.message }));
    }

}