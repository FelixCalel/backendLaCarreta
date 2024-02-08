import { Request, Response } from 'express';
import { SapFunctions } from '../services/sapFunctions.services';
import { consultaClientesAsync } from '../../config/soapCliente.adapter';

export class SapController {

    constructor(
        private readonly clientes = new SapFunctions(),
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
           try {
                const data  =  await this.clientes.listarClientes({"dbsap":dbsap, "ipsap":ipsap})
                
                res.json(data);
           }
           catch(errro){
            res.status(500).send(errro);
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