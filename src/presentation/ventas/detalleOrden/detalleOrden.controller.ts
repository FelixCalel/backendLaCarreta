import { Request, Response } from "express";
import { CustomError } from "../../../domain/errors/custom.error";
import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";
import { GetAllDetalleOrdenCase } from "../../../domain/use-case/detalleOrden/get-detalleOrden";
import { CreateDetalleOrdenDto } from "../../../domain/dtos/DetalleOrden/create-detalleOrden.dto";
import { CreateDetalleOrdenCase } from "../../../domain/use-case/detalleOrden/create-detalleOrden";
import { DeleteDetalleOrdenCase } from "../../../domain/use-case/detalleOrden/delete-detalleOrden";
import { GetDetallesByPedidoIdCase } from "../../../domain/use-case/detalleOrden/buscar-detalleOrden";
import { GetPedidoModeloByUserCase } from "../../../domain/use-case/detalleOrden/get-pedidoModelo";
import { UpdateDetalleOrdenDto } from "../../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { UpdateDetalleOrdenCase } from "../../../domain/use-case/detalleOrden/update-detalleOrden";
import { CopyLastPedidoDetallesCase } from "../../../domain/use-case/detalleOrden/copy-last-detalles";
import { GetAllDetalleOrdenByRoleIdCase } from "../../../domain/use-case/detalleOrden/getAllByRole-detalleOrden";
import { AuthMiddleware } from "../../middleware/auth.middleware";

export class DetalleOrdenController {
  constructor(
    private readonly detalleOrdenRepository: DetalleOrdenRepository
  ) { }
  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    return res.status(500).json({ error: "Internal Server Error" });
  };

  public getAll = async (req: Request, res: Response) => {
    new GetAllDetalleOrdenCase(this.detalleOrdenRepository)
      .execute()
      .then((detallesOrden) => res.json(detallesOrden))
      .catch((error) => this.handleError(error, res));
  };

  public getProveedores = async (req: Request, res: Response) => {
    new GetAllDetalleOrdenCase(this.detalleOrdenRepository)
      .execute()
      .then((detallesOrden) => res.json(detallesOrden))
      .catch((error) => this.handleError(error, res));
  };

  public create = async (req: Request, res: Response) => {
    let userId = (req as any).user?.id;
    if (!userId) {
      userId = AuthMiddleware.extractUserId(req);
    }

    const finalUserId = userId ? Number(userId) : (req.body.createdBy ? Number(req.body.createdBy) : null);

    const [error, createDetalleOrdenDto] = CreateDetalleOrdenDto.create({
      ...req.body,
      createdBy: finalUserId,
      updatedBy: finalUserId,
    });

    if (error) {
      console.log("Error:", error);
      return res.status(400).json({ message: error });
    }

    try {
      const newDetalle = await new CreateDetalleOrdenCase(
        this.detalleOrdenRepository
      ).execute(createDetalleOrdenDto!);

      res.status(201).json(newDetalle);
    } catch (error) {
      console.error("Unexpected Error:", error);
      res.status(500).json({ message: "Error interno del servidor" });
    }
  };

  public deleteById = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
      let userId = (req as any).user?.id;
      if (!userId) {
        userId = AuthMiddleware.extractUserId(req);
      }
      const finalUserId = userId ? Number(userId) : null;

      await new DeleteDetalleOrdenCase(this.detalleOrdenRepository)
        .execute(Number(id), finalUserId ?? undefined)
        .then(() =>
          res
            .status(200)
            .json({ message: "Detalle de orden eliminado exitosamente" })
        )
        .catch((error) => this.handleError(error, res));
    } catch (error) {
      console.error("Error inesperado:", error);
      res.status(500).json({ message: "Error interno del servidor" });
    }
  };

  public getByPedidoId = async (req: Request, res: Response) => {
    const { pedidoId } = req.params;
    try {
      const detallesOrden = await new GetDetallesByPedidoIdCase(
        this.detalleOrdenRepository
      ).execute(Number(pedidoId));

      if (!detallesOrden || detallesOrden.length === 0) {
        return res.status(200).json([]);
      }

      const detallesConDatosExtra = detallesOrden.map((detalle) => {
        return {
          ...detalle,
          comentarioDisplay: detalle.comentarioDisplay ?? null,
          fechaOrdenDisplay: detalle.fechaOrdenDisplay ?? null,
        };
      });

      res.status(200).json(detallesConDatosExtra);
    } catch (error) {
      console.error("Error al obtener los detalles del pedido:", error);
      this.handleError(error, res);
    }
  };

  public getPedidoModelo = async (req: Request, res: Response) => {
    const { deudorId, pedidoId, tiendaId } = req.params;
    try {
      const pedidoModelo = await new GetPedidoModeloByUserCase(
        this.detalleOrdenRepository
      ).execute(Number(deudorId), Number(pedidoId), Number(tiendaId));
      res.json(pedidoModelo);
    } catch (error) {
      console.error("Error al obtener pedido modelo:", error);
      res.status(500).json({ message: "Error al obtener pedido modelo." });
    }
  };

  public updateById = async (req: Request, res: Response) => {
    const { id, pedidoId } = req.params;
    const { cantidad } = req.body;

    let userId = (req as any).user?.id;
    if (!userId) {
      userId = AuthMiddleware.extractUserId(req);
    }

    const finalUserId = userId ? Number(userId) : (req.body.updatedBy ? Number(req.body.updatedBy) : null);

    const [error, updateDetalleOrdenDto] = UpdateDetalleOrdenDto.create({
      id: Number(id),
      pedidoId: Number(pedidoId),
      cantidad: cantidad,
      updatedBy: finalUserId,
    });

    if (error || !updateDetalleOrdenDto) {
      return res
        .status(400)
        .json({ message: error || "Datos de actualización inválidos" });
    }

    try {
      new UpdateDetalleOrdenCase(this.detalleOrdenRepository)
        .execute(updateDetalleOrdenDto)
        .then((updatedDetalle) => res.status(200).json(updatedDetalle))
        .catch((error) => this.handleError(error, res));
    } catch (error) {
      console.error("Error inesperado:", error);
      res.status(500).json({ message: "Error interno del servidor" });
    }
  };

  public copyLastPedidoDetails = async (req: Request, res: Response) => {
    const { ciudadId, deudorId, tiendaId, usuarioId } = req.body;

    if (!ciudadId || !deudorId || !tiendaId) {
      return res.status(400).json({ message: "Faltan parámetros" });
    }

    try {
      const resultado = await new CopyLastPedidoDetallesCase(
        this.detalleOrdenRepository
      ).execute({
        ciudadId: Number(ciudadId),
        deudorId: Number(deudorId),
        tiendaId: Number(tiendaId),
        usuarioId: Number(usuarioId),
      });

      return res.status(201).json(resultado);
    } catch (error) {
      if (error instanceof CustomError) {
        if (error.message === "No existe un pedido aprobado anterior") {
          return res.status(200).json({ message: "No hay pedidos anteriores para copiar, se inicia pedido vacío." });
        }
        return res.status(error.statusCode).json({ error: error.message });
      }
      console.error("Error inesperado:", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  };

  public getAllByRoleId = async (req: Request, res: Response) => {
    try {
      const roleId = parseInt(req.params.roleId, 10);

      if (isNaN(roleId)) {
        return res.status(400).json({
          message: "roleId es necesario y debe ser un número valido.",
        });
      }

      const detalleOrden = await new GetAllDetalleOrdenByRoleIdCase(
        this.detalleOrdenRepository
      ).execute(roleId);

      res.json(detalleOrden);
    } catch (error) {
      this.handleError(error, res);
    }
  };
}
