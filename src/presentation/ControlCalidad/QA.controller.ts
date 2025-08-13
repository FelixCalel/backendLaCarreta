import { Request, Response } from "express";
import { QaPedidoRepository } from "../../domain/repositories/qa.repository";
import { FindOneQaPedidoDto } from "../../domain/dtos/QA/buscar-QA-dto";
import { CreateQaPedidoDto } from "../../domain/dtos/QA/create-QA-dto";
import { UpdateQaPedidoDto } from "../../domain/dtos/QA/update-QA-dto";

export class QaPedidoController {
    constructor(private readonly repo: QaPedidoRepository) { }

    private handleError(error: any, res: Response) {
        console.error("[qa_pedido]", error);
        return res.status(400).json({ ok: false, error: error?.message || "Error" });
    }

    getAll = async (_req: Request, res: Response) => {
        try {
            const rows = await this.repo.getAll();
            return res.json({ ok: true, data: rows });
        } catch (e) { return this.handleError(e, res); }
    };

    getById = async (req: Request, res: Response) => {
        const [err, dto] = FindOneQaPedidoDto.findOne({ id: req.params.id });
        if (err) return res.status(400).json({ ok: false, error: err });

        try {
            const row = await this.repo.getById(dto!.id);
            if (!row) return res.status(404).json({ ok: false, error: "No encontrado" });
            return res.json({ ok: true, data: row });
        } catch (e) { return this.handleError(e, res); }
    };

    create = async (req: Request, res: Response) => {
        const [err, dto] = CreateQaPedidoDto.create(req.body ?? {});
        if (err) return res.status(400).json({ ok: false, error: err });

        try {
            const created = await this.repo.create(dto!.toPlainObject());
            return res.status(201).json({ ok: true, data: created });
        } catch (e) { return this.handleError(e, res); }
    };

    update = async (req: Request, res: Response) => {
        const [err, dto] = UpdateQaPedidoDto.create({ ...req.body, id: req.params.id });
        if (err) return res.status(400).json({ ok: false, error: err });

        try {
            const updated = await this.repo.update(dto!.id, dto!.values);
            return res.json({ ok: true, data: updated });
        } catch (e) { return this.handleError(e, res); }
    };

    remove = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const usuarioId = Number(req.body?.usuarioId ?? 1);
        if (Number.isNaN(id)) return res.status(400).json({ ok: false, error: "id inválido" });

        try {
            const deleted = await this.repo.remove(id, usuarioId);
            return res.json({ ok: true, data: deleted });
        } catch (e) { return this.handleError(e, res); }
    };

    getAllGrouped = async (_req: Request, res: Response) => {
        const result = await this.repo.getAllGrouped();
        return res.json(result);
    };

    seedFromSAP = async (req: Request, res: Response) => {
        const usuarioId = Number(req.body?.usuarioId ?? 1);
        const produccionId = req.params.produccionId ? Number(req.params.produccionId) : undefined;
        if (Number.isNaN(usuarioId)) return res.status(400).json({ ok: false, error: "usuarioId inválido" });

        try {
            const result = await this.repo.seedFromSAP(usuarioId, produccionId);
            return res.json({ ok: true, ...result });
        } catch (e) { return this.handleError(e, res); }
    };
}
