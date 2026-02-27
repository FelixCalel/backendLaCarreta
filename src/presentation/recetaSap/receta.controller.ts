import { Request, Response } from 'express';
import { PedidoRecetaService } from '../services/sap-ws/recetaSap-service';

export class PedidoRecetaController {
    constructor(private readonly service = new PedidoRecetaService()) { }

    importarTodas = async (req: Request, res: Response) => {
        const { dbsap, ipsap, warehouses = [], empresaId } = req.body;
        const userId = (req as any).user?.id || 1;

        try {
            const resumen = await this.service.importarTodasLasRecetasDesdeSAP({
                dbsap,
                ipsap,
                warehouses,
                empresaId,
            }, userId);
            res.status(201).json(resumen);
        } catch (e: any) {
            res.status(500).json({ msg: 'Error', error: e.message ?? e });
        }
    };
}
