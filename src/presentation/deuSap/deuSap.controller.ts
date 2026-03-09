import { Request, Response } from 'express';
import { SapFunctionsService } from '../services/sap-ws/sapFuncs.service';

export class SapController {
    constructor(
        private readonly clientes = new SapFunctionsService(),
    ) { }

    public listarCatalogoWS = async (req: Request, res: Response) => {
        try {
            const data = await this.clientes.listarCatalogoSap()
            res.json(data);

        } catch (err) {
            res.status(500).send(err);
        }
    }


    public consultarClientes = async (req: Request, res: Response) => {
        const dbsap = req.body.dbsap
        const ipsap = req.body.ipsap
        const empresaId = req.body.empresaId || null
        const userId = (req as any).user?.id || 1;

        try {
            const data = await this.clientes.listarClientes({ "dbsap": dbsap, "ipsap": ipsap }, empresaId, userId)

            res.status(200).json(data);
        }
        catch (errro) {
            res.status(500).send({
                error: errro,
                msg: 'No se puede obtener información con el cuerpo de solicitud enviado'
            });
        }
    }

    public exportarPedidosSAP = async (req: Request, res: Response) => {
        const { dbsap, ipsap, ids } = req.body;
        if (!dbsap || !ipsap) {
            return res.status(400).json({
                msg: 'Debe enviar "dbsap" e "ipsap" en el cuerpo de la petición',
            });
        }
        try {
            const resultado = await this.clientes.exportarPedidosPendientes(dbsap, ipsap, ids);
            return res.status(200).json({ enviados: resultado });
        } catch (error) {
            return res.status(500).json({
                error: error instanceof Error ? error.message : error,
                msg: "Error al exportar los pedidos a SAP",
            });
        }
    };


    public exportarProduccionPedidoSap = async (req: Request, rest: Response) => {
        const { dbsap, ipsap } = req.body;
        if (!dbsap || !ipsap) {
            return rest.status(400).json({
                msg: 'No se puede obtener la informacion con el cuerpo de solictud enviado'
            });
        }
        try {
            const resultado = await this.clientes.exportarPedidoSAP(dbsap, ipsap);
            return rest.status(200).json({ enviados: resultado });
        } catch (error) {
            return rest.status(500).json({
                error: error instanceof Error ? error.message : error,
                msg: "Error al exportar los pedidos a SAP",
            })

        }
    }


    public exportarOrdenFabricacionSAP = async (req: Request, res: Response) => {
        const { dbsap, ipsap, ids, fecha, comentario } = req.body;
        if (!dbsap || !ipsap || !ids || !Array.isArray(ids)) {
            return res.status(400).json({
                msg: 'Debe enviar "dbsap", "ipsap" y un arreglo de "ids"',
            });
        }
        try {
            const resultado = await this.clientes.exportarOrdenFabricacion(dbsap, ipsap, ids, fecha, comentario);
            return res.status(200).json({ enviados: resultado });
        } catch (error) {
            return res.status(500).json({
                error: error instanceof Error ? error.message : error,
                msg: "Error al exportar la orden de fabricacion a SAP",
            });
        }
    };


    public crearSocioNegocio = async (req: Request, res: Response) => {
        res.json('Crear socio de negocios SAP');
    }
    public actualizarSocioNegocio = async (req: Request, res: Response) => {
        res.json('consulta de clientes SAP');
    }
    public listarSocioNegocio = async (req: Request, res: Response) => {
        res.json('consulta de clientes SAP');
    }

}