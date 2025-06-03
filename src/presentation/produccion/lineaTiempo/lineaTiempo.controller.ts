import { Request, Response } from "express";
import { CustomError } from "../../../domain/errors/custom.error";
import { ProcesarPedidosLineaTiempoCase } from "../../../domain/use-case/produccion/linea-tiempo/procesar-pedidos";
import { LineaTiempoDataSourceImpl } from "../../../infrastructure/datasource/produccion/linea-tiempo.datasource.impl";
import { LineaTiempoRepositoryImpl } from "../../../infrastructure/repositories/produccion/linea-tiempo.repository.impl";

export class LineaTiempoController {
    private readonly useCase: ProcesarPedidosLineaTiempoCase;

    constructor() {
        const ds = new LineaTiempoDataSourceImpl();
        const repo = new LineaTiempoRepositoryImpl(ds);
        this.useCase = new ProcesarPedidosLineaTiempoCase(repo);
    }

    private handleError(err: unknown, res: Response) {
        if (err instanceof CustomError) {
            return res.status(err.statusCode).json({ error: err.message });
        }
        console.error(err);
        res.status(500).json({ error: "Error interno del servidor" });
    }

    procesar = async (_req: Request, res: Response) => {
        try {
            const resultado = await this.useCase.execute();
            res.json(resultado);
        } catch (err) {
            this.handleError(err, res);
        }
    };
}
