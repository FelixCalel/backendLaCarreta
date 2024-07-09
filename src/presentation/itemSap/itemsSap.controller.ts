import { Request, Response } from 'express';
import { ItemsSapService } from '../services/sap-ws/itemsSap.service';
// HERE WE BUILD THE MUESTRE DE MATERIA PRIMA

export class ItemsSapController {

  constructor(
    private readonly items = new ItemsSapService()
  ) {}

  public queryItems = async (
    req: Request,
    res: Response,
  ) => {
    const warehouses = req.body.warehouses; // needs to by an strings of strings
    const dbsap = req.body.dbsap;
    const ipsap = req.body.ipsap;

    try {
      const data = await this.items.listItemsWS(
        //   {  "warehouses": warehouses, "dbsap":dbsap, "ipsap":ipsap }
        {
          warehouses:
            "'CA-0300','CA-0100','CA-0102','CA-0103','CA-0104','CA-0105','CA-01008'",
          dbsap: dbsap,
          ipsap: ipsap,
        },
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
