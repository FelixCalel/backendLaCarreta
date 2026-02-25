import { Request, Response } from "express";
import { PedidoPRepositoryImpl } from "../../../infrastructure/repositories/produccion/pedidoProd.repository.impl";
import { UpdatePedidoProduccionDto } from "../../../domain/dtos/produccion/pedidoProduccion/update-pedido.dto";
import { GetAllPedidosProduccion } from "../../../domain/use-case/produccion/pedidosProduccion/get-pedido";
import { GetPedidoProduccionByPedidoId } from "../../../domain/use-case/produccion/pedidosProduccion/get-ByPedido";
import { UpdatePedidosProduccion } from "../../../domain/use-case/produccion/pedidosProduccion/update-pedido";
import { GetDetallesYProduccion } from "../../../domain/use-case/produccion/pedidosProduccion/get-detalles-produccion"; // Nuevo caso de uso
import { GetPedidoProductionMetadataUseCase } from "../../../domain/use-case/pedido/get-pedidoProduction-metadata";
import { GetAllPedidosAgrupadosCase } from "../../../domain/use-case/produccion/pedidosProduccion/get-pedidos-agrupados";
import { UpdateMultiplePedidosProduccion } from "../../../domain/use-case/produccion/pedidosProduccion/update-multiple-pedidos";

export class PedidoProduccionController {
  constructor(
    private readonly pedidoProduccionRepository: PedidoPRepositoryImpl
  ) { }

  private handleError(error: unknown, res: Response) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "Internal Server Error" });
  }

  public getAllPedidos = async (req: Request, res: Response) => {
    try {
      const useCase = new GetAllPedidosProduccion(this.pedidoProduccionRepository);
      const result = await useCase.execute();
      return res.status(200).json(result);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  public getAllPedidosAgrupados = (req: Request, res: Response) => {
    const { etapaId, completed } = req.query;
    const user = (req as any).user;

    const parsedEtapaId = etapaId ? Number(etapaId) : undefined;
    const parsedCompleted = completed === 'true' ? true : (completed === 'false' ? false : undefined);

    new GetAllPedidosAgrupadosCase(this.pedidoProduccionRepository)
      .execute(parsedEtapaId, parsedCompleted, user)
      .then(pedidos => res.json(pedidos))
      .catch(error => this.handleError(error, res));
  };

  public getUnassignedOrders = async (req: Request, res: Response) => {
    try {
      const pedidos = await this.pedidoProduccionRepository.getUnassignedOrders();
      return res.status(200).json(pedidos);
    } catch (error) {
      console.error("[getUnassignedOrders] Error:", error);
      return this.handleError(error, res);
    }
  };

  public getPedidoById = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
      const useCase = new GetPedidoProduccionByPedidoId(this.pedidoProduccionRepository);
      const result = await useCase.execute(Number(id));

      if (!result) {
        return res.status(404).json({ error: "Pedido no encontrado." });
      }

      return res.status(200).json(result);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  public getDetallesYProduccion = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
      const useCase = new GetDetallesYProduccion(this.pedidoProduccionRepository);
      const result = await useCase.execute(Number(id));

      if (!result || result.length === 0) {
        return res.status(200).json([]);
      }

      return res.status(200).json(result);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  public updatePedido = async (req: Request, res: Response) => {
    const { id } = req.params;
    const data: UpdatePedidoProduccionDto = req.body;

    try {
      const useCase = new UpdatePedidosProduccion(this.pedidoProduccionRepository);
      const result = await useCase.execute(Number(id), data);

      return res.status(200).json(result);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  public updateMultiplePedidos = async (req: Request, res: Response) => {
    const { ids } = req.body;
    const data: UpdatePedidoProduccionDto = req.body.data;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: "Se requiere un array de IDs" });
    }

    try {
      const useCase = new UpdateMultiplePedidosProduccion(this.pedidoProduccionRepository);
      await useCase.execute(ids, data);
      return res.status(200).json({ message: "Pedidos actualizados correctamente" });
    } catch (error) {
      return this.handleError(error, res);
    }
  };


  public getPedidoProductionMetada = async (_req: Request, res: Response) => {
    try {
      const useCase = new GetPedidoProductionMetadataUseCase();
      const metadata = await useCase.execute("prod_pedido_produccion");
      return res.status(200).json(metadata);
    } catch (error: any) {
      return this.handleError(error, res);
    }
  };

  public getRechazoByPedidoId = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
      const result = await this.pedidoProduccionRepository.findRechazoByPedidoId(Number(id));

      if (!result) {
        return res.status(200).json(null);
      }

      return res.status(200).json(result);
    } catch (error) {
      return this.handleError(error, res);
    }
  };
}
