import { GrupoRepositoryImpl } from "../../infrastructure/repositories/grupo.repository.impl";
import { GrupoDataSourceImpl } from "../../infrastructure/datasource/grupo.datasource.impl";
import { GetGrupo } from "../../domain/use-case/grupo/get-grupo";
import { GetGrupoById } from "../../domain/use-case/grupo/get-grupoById";
import { RequestHandler } from "express";


const dataSource = new GrupoDataSourceImpl();
const repository = new GrupoRepositoryImpl(dataSource);


export class GrupoController {
    private readonly getGrupoUseCase: GetGrupo;
    private readonly getGrupoByIdUseCase: GetGrupoById;

    constructor() {
        this.getGrupoUseCase = new GetGrupo(repository);
        this.getGrupoByIdUseCase = new GetGrupoById(repository);
    }


    public getAllGrupo: RequestHandler = async (req, res) => {
        try {
            const grupos = await this.getGrupoUseCase.excute();
            res.status(200).json(grupos);
        } catch (error) {
            console.error("Error getting Grupo:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };

    public getGrupoById: RequestHandler = async (req, res) => {
        const id = parseInt(req.params.id);
        try {
            const grupo = await this.getGrupoByIdUseCase.execute(id);
            if (grupo) {
                res.status(200).json(grupo);
            } else {
                res.status(404).json({ message: "Grupo not found" });
            }
        } catch (error) {
            console.error("Error getting Grupo by ID:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };
}