import { CategoriaRepositoryImpl } from "../../infrastructure/repositories/categoria.repository.impl";
import { CategoriaDataSourceImpl } from "../../infrastructure/datasource/categoria.datasource.impl";
import { GetCategoria } from "../../domain/use-case/produccion/categoria/get-categoria";
import { GetCategoriaById } from "../../domain/use-case/produccion/categoria/get-categoriaById";
import { RequestHandler } from "express";


const dataSource = new CategoriaDataSourceImpl();
const repository = new CategoriaRepositoryImpl(dataSource);


export class CategoriaController {
    private readonly getCategoriaUseCase: GetCategoria;
    private readonly getCategoriaByIdUseCase: GetCategoriaById;

    constructor() {
        this.getCategoriaUseCase = new GetCategoria(repository);
        this.getCategoriaByIdUseCase = new GetCategoriaById(repository);
    }


    public getAllCategoria: RequestHandler = async (req, res) => {
        try {
            const categorias = await this.getCategoriaUseCase.excute();
            res.status(200).json(categorias);
        } catch (error) {
            console.error("Error getting categoria:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };

    public getCategoriaById: RequestHandler = async (req, res) => {
        const id = parseInt(req.params.id);
        try {
            const categoria = await this.getCategoriaByIdUseCase.execute(id);
            if (categoria) {
                res.status(200).json(categoria);
            } else {
                res.status(404).json({ message: "Categoria not found" });
            }
        } catch (error) {
            console.error("Error getting categoria by ID:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };
}