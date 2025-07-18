import { Request, Response } from 'express';
//import { PedidoRecetaService } from '../services/sap-ws/recetaSap-service';

export class PedidoRecetaController {
    //constructor(private readonly service = new PedidoRecetaService()) { }

    // POST /api/sap/receta/registrarRecetas
    // obtenerRecetaSAP = async (req: Request, res: Response) => {
    //     const { pedidoProduccionId, dbsap, ipsap } = req.body;

    //     try {
    //         const result = await this.service.obtenerRecetaDesdeSAP({
    //             pedidoProduccionId: Number(pedidoProduccionId),
    //             dbsap,
    //             ipsap,
    //         });
    //         res.status(201).json(result);
    //     } catch (e: any) {
    //         res.status(500).json({ msg: 'Error general', error: e.message ?? e });
    //     }
    // };
}
