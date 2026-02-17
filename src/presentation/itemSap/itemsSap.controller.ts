import { Request, Response } from 'express';
import { ItemsSapService } from '../services/sap-ws/itemsSap.service';

export class ItemsSapController {

  constructor(
    private readonly items = new ItemsSapService()
  ) { }

  public queryItems = async (req: Request, res: Response) => {
    const warehouses = req.body.warehouses; // Debe ser un array o string de códigos de almacén
    const dbsap = req.body.dbsap;
    const ipsap = req.body.ipsap;
    const empresaId = req.body.empresaId;

    const userId = (req as any).user?.id || 1; // Aunque el middleware asegura que exista, se pone fallback por seguridad

    try {
      const data = await this.items.listItemsWS(
        {
          warehouses: warehouses,
          dbsap: dbsap,
          ipsap: ipsap,
        },
        empresaId,
        userId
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
