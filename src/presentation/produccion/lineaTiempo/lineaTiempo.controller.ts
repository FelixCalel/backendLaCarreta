import { Request, Response } from "express";
import { LineaTiempoRepository } from "../../../domain/repositories/produccion/linea-tiempo.repository";
import { CustomError } from "../../../domain/errors/custom.error";
import { ProcessPedidosCase } from "../../../domain/use-case/lineaTiempo/lineaTiempo.case";

export class LineaTiempoController {
    constructor(private readonly lineaTiempoRepository: LineaTiempoRepository) { }

    private handleError(error: unknown, res: Response) {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: "Internal Server Error" });
    }

    public procesarPedidos = async (req: Request, res: Response) => {
        try {
            const useCase = new ProcessPedidosCase(this.lineaTiempoRepository);
            const resultado = await useCase.execute();
            return res.status(200).json(resultado);
        } catch (error) {
            return this.handleError(error, res);
        }
    };
}