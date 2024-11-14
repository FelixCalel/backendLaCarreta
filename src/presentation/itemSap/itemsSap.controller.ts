import { Request, Response } from 'express';
import { ItemsSapService } from '../services/sap-ws/itemsSap.service';

export class ItemsSapController {

  constructor(
    private readonly items = new ItemsSapService()
  ) {}

  public queryItems = async (req: Request, res: Response ) => {
    // Obtén los valores dinámicamente del cuerpo de la solicitud
    const warehouses = req.body.warehouses; // Debe ser un array o string de códigos de almacén
    const dbsap = req.body.dbsap;
    const ipsap = req.body.ipsap;
    const empresaId = req.body.empresaId;
  
    try {
      const data = await this.items.listItemsWS(
        {
          warehouses: warehouses,
          dbsap: dbsap,
          ipsap: ipsap,
        },
        empresaId
      );
  
      res.status(200).json(data);
    } catch (error) {
      res.status(400).send({
        error: error,
        msg: 'Cannot get info with the body sent error -> ' + error,
      });
    }
  };
  
}
