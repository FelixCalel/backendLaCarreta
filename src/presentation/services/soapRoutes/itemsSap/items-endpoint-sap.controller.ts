// import { Request, Response } from 'express';
// import { SapFunctionsService } from '../../../presentation/services';
// // import { consultaClientesAsync } from '../../config/soapCliente.adapter';

// export class SapController {

//     constructor(
//         private readonly clientes = new SapFunctionsService(),
//     ){}

//     public listarCatalogoWS = async (req: Request, res: Response) => {
//         try{
//             const data = await this.clientes.listarCatalogoSap()
//             res.json(data);

//         }catch(err ){
//             res.status(500).send(err);
//         }
//     }

//     public consultarClientes = async (req: Request, res: Response) => {
  
       
//            const dbsap = req.body.dbsap 
//            const ipsap = req.body.ipsap
//            try {
//                 const data  =  await this.clientes.listarClientes({"dbsap":dbsap, "ipsap":ipsap})
    
//                 res.status(200).json(data);
//            }
//            catch(errro){
//             res.status(500).send({
//                 error: errro,
//                 msg: 'Cannot get info with the req body sent'
//             });
//            }
//     }

//     public crearSocioNegocio = async (req: Request, res: Response) => {
//         res.json('Crear socio de negocios SAP');
//     }
//     public actualizarSocioNegocio = async (req: Request, res: Response) => {
//         res.json('consulta de clientes SAP');
//     }
//     public listarSocioNegocio = async (req: Request, res: Response) => {
//         res.json('consulta de clientes SAP');
//     }
    
// }