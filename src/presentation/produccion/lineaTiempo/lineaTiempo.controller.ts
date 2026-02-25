import { Request, Response } from "express";
import { LineaTiempoRepository } from "../../../domain/repositories/produccion/linea-tiempo.repository";
import { CustomError } from "../../../domain/errors/custom.error";
import { ProcessPedidosCase } from "../../../domain/use-case/produccion/linea-tiempo/interface";
import { AvanzarEtapaUseCase } from "../../../domain/use-case/produccion/linea-tiempo/avanzarEtapas";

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

    public avanzarEtapa = async (req: Request, res: Response) => {
        const { pedidoId, usuarioId, comentario, fechaOrden } = req.body;

        if (!pedidoId || !usuarioId) {
            return res.status(400).json({ error: "Faltan campos requeridos: pedidoId y usuarioId" });
        }

        try {
            const useCase = new AvanzarEtapaUseCase(this.lineaTiempoRepository);
            const resultado = await useCase.execute(pedidoId, usuarioId, comentario, fechaOrden);
            return res.status(200).json({ message: resultado });
        } catch (error) {
            console.error('[avanzar-etapa]', error);
            return this.handleError(error, res);
        }
    };
}