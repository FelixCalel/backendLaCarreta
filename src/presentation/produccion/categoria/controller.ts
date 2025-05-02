import { Request, Response } from 'express';
import { CategoriaRepositoryImpl } from "../../../infrastructure/repositories/produccion/categoria.repository.impl";
import { GetCategoria } from '../../../domain/use-case/produccion/categoria/get-categoria';

export class CategoriaController {
    constructor(
        private readonly categoriaRepository: CategoriaRepositoryImpl
    ) {}

    public getAllCategoria = async (req: Request, res: Response) => {

        new GetCategoria(this.categoriaRepository)
            .execute()
            .then(categorias => res.status(200).json(categorias))
            .catch(error => res.status(400).json({ error: error.message }));
    }

}