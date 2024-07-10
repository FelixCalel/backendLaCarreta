import { Request, Response } from 'express';
import { SapFunctionsService } from '../services/sap-ws/sapFuncs.service';
// import { consultaClientesAsync } from '../../config/soapCliente.adapter';

export class SapController {

    constructor(
        private readonly clientes = new SapFunctionsService(),
    ){}

    public listarCatalogoWS = async (req: Request, res: Response) => {
        try{
            const data = await this.clientes.listarCatalogoSap()
            res.json(data);

        }catch(err ){
            res.status(500).send(err);
        }
    }

    public consultarClientes = async (req: Request, res: Response) => {
  
       
           const dbsap = req.body.dbsap 
           const ipsap = req.body.ipsap
           const companyId = req.body.compnayId
           try {
                const data  =  await this.clientes.listarClientes({"dbsap":dbsap, "ipsap":ipsap}, companyId)
    
                res.status(200).json(data);
           }
           catch(errro){
            res.status(500).send({
                error: errro,
                msg: 'No se puede obtener información con el cuerpo de solicitud enviado'
            });
           }
    }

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