import { Request, Response } from "express";
import { LineaTiempoDetalleRepository } from "../../../domain/repositories/produccion/linea-tiempo-detalle.repository";
import { AvanzarEtapaDetalleCase } from "../../../domain/use-case/produccion/lineaTiempoDetalle/AvanzarEtapaDetalleCase";
import { AvanzarEtapasDetalleCase } from "../../../domain/use-case/produccion/lineaTiempoDetalle/AvanzarEtapasDetalleCase";


export class LineaTiempoDetalleController {
  constructor(private readonly repo: LineaTiempoDetalleRepository) { }

  avanzarDetalle = async (req: Request, res: Response) => {
    const { detalleOrdenId, usuarioId, comentario } = req.body;

    const useCase = new AvanzarEtapaDetalleCase(this.repo);
    try {
      const resultado = await useCase.execute(detalleOrdenId, usuarioId, comentario);
      return res.json({ ok: true, mensaje: resultado });
    } catch (error) {
      return res.status(500).json({ ok: false, error: error instanceof Error ? error.message : "Internal Server Error" });
    }
  };

  avanzarDetalles = async (req: Request, res: Response) => {
    const { detalleOrdenIds, usuarioId, comentario, fechaOrden, avanzar } = req.body;

    const useCase = new AvanzarEtapasDetalleCase(this.repo);
    try {
      const resultado = await useCase.execute(detalleOrdenIds, usuarioId, comentario, fechaOrden, avanzar);
      return res.json({ ok: true, resultado });
    } catch (error) {
      return res.status(500).json({ ok: false, error: error instanceof Error ? error.message : "Internal Server Error" });
    }
  };
}
