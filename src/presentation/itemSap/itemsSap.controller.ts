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

  public queryStock = async (req: Request, res: Response) => {
    const itemcode = req.body.itemcode;
    const pedidoId = req.body.pedidoId;

    const userId = (req as any).user?.id || 1;

    try {
      if (!itemcode || !pedidoId) {
        return res.status(400).send({ msg: 'Faltan parámetros: itemcode o pedidoId' });
      }

      const { prisma } = await import('../../data/postgres');
      const pedido = await prisma.prod_pedido_produccion.findUnique({
        where: { id: Number(pedidoId) },
        include: {
          detallePedido: {
            include: {
              pedido: {
                include: {
                  tienda: {
                    include: {
                      deudor: {
                        include: {
                          empresa: true
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      });

      const empresa = pedido?.detallePedido?.pedido?.tienda?.deudor?.empresa;

      if (!empresa) {
        return res.status(404).send({ msg: 'No se encontro la empresa asociada al pedido' });
      }

      const dbsap = empresa.baseDatos;
      const ipsap = empresa.ipBaseDatos;
      const empresaId = empresa.id;

      if (!dbsap || !ipsap) {
        return res.status(400).send({ msg: 'La empresa no tiene dbsap o ipsap configurado' });
      }

      const data = await this.items.getStockDisponible(
        {
          dbsap,
          ipsap,
          itemcode,
        },
        empresaId,
        userId
      );

      return res.status(200).json(data);
    } catch (error) {
      console.error("[queryStock]", error);
      return res.status(500).send({
        error: String(error),
        msg: 'Error al consultar stock -> ' + error,
      });
    }
  };

}
