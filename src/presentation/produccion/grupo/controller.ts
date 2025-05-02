import { Request, Response } from 'express';
import { GrupoRepositoryImpl } from "../../../infrastructure/repositories/produccion/grupo.repository.impl";
import { GetGrupo } from "../../../domain/use-case/produccion/grupo/get-grupo";

export class GrupoController {
    constructor(
        private readonly grupoRepository: GrupoRepositoryImpl
    ) {}

    public getAllGrupo = async (req: Request, res: Response) => {
        new GetGrupo(this.grupoRepository)
            .execute()
            .then(grupos => res.status(200).json(grupos))
            .catch(error => res.status(400).json({ error: error.message }));
    }

}