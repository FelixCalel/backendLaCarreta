import { MesaRepositoryImpl } from "../../infrastructure/repositories/mesa.repository.impl";
import { MesaDataSourceImpl } from "../../infrastructure/datasource/mesa.datasource.impl";
import { CreateMesaDTO, UpdateMesaDTO } from "../../domain/dtos/mesa/mesa.dto";
import { CreateMesaUseCase } from "../../domain/use-case/mesa/create-mesa";
import { UpdateMesaUseCase } from "../../domain/use-case/mesa/update-mesa";
import { GetMesa } from "../../domain/use-case/mesa/get-mesa";
import { RequestHandler } from "express";


const dataSource = new MesaDataSourceImpl();
const repository = new MesaRepositoryImpl(dataSource);


export class MesaController {
    private readonly createMesaUseCase: CreateMesaUseCase;
    private readonly updateMesaUseCase: UpdateMesaUseCase;
    private readonly getMesaUseCase: GetMesa;

    constructor() {
        this.createMesaUseCase = new CreateMesaUseCase(repository);
        this.updateMesaUseCase = new UpdateMesaUseCase(repository);
        this.getMesaUseCase = new GetMesa(repository);
    }

    public createMesa: RequestHandler = async (req, res) => {
        const dto: CreateMesaDTO = req.body;
        try {
            const result = await this.createMesaUseCase.execute(dto);
            if (result) {
                res.status(201).json(dto);
            } else {
                res.status(400).json({ message: "Failed to create mesa" });
            }
        } catch (error) {
            console.error("Error creating mesa:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };

    public updateMesa: RequestHandler = async (req, res): Promise<void> => {
        const id = parseInt(req.params.id, 10);
        const dto: UpdateMesaDTO = req.body;
        try {
            const result = await this.updateMesaUseCase.execute(dto, id);
            if (result) {
                res.status(200).json(dto);
            } else {
                res.status(400).json({ message: "Failed to update mesa" });
            }
        } catch (error) {
            console.error("Error updating mesa:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };

    public getAllMesa: RequestHandler = async (req, res) => {
        try {
            const mesas = await this.getMesaUseCase.excute();
            res.status(200).json(mesas);
        } catch (error) {
            console.error("Error getting mesas:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    };
}