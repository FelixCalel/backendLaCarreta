import { Request, Response } from 'express'
import { PedidoRecetaService } from '../services/sap-ws/recetaSap-service'

export class PedidoRecetaController {
    constructor(private readonly service = new PedidoRecetaService()) { }

    // obtenerRecetaSAP = async (req: Request, res: Response) => {
    //     const { pedidoProduccionId } = req.params;
    //     const { warehouses = [], dbsap, ipsap } = req.body;

    //     try {
    //         const data = await this.service.obtenerRecetaDesdeSAP({
    //             pedidoProduccionId: Number(pedidoProduccionId),
    //             warehouses,
    //             dbsap,
    //             ipsap,
    //         });

    //         res.status(201).json(data);
    //     } catch (e: any) {
    //         res.status(500).json({ msg: 'Error', error: e.message ?? e });
    //     }
    // };


    // importarTodas = async (req: Request, res: Response) => {
    //     const { dbsap, ipsap, warehouses = [] } = req.body;

    //     try {
    //         const resumen = await this.service.importarTodasLasRecetasDesdeSAP({
    //             dbsap,
    //             ipsap,
    //             warehouses,
    //         });
    //         res.status(201).json(resumen);
    //     } catch (e: any) {
    //         res.status(500).json({ msg: 'Error', error: e.message ?? e });
    //     }
    // };

}


