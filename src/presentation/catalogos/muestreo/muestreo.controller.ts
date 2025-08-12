import { Request, Response } from 'express';
import { MuestreoRepository } from '../../../domain/repositories/muestreo.respository';
import { CreateMuestreoDto } from '../../../domain/dtos/muestreo/create-muestreo.dto';
import { UpdateMuestreoDto } from '../../../domain/dtos/muestreo/update-muestreo.dto';

export class MuestreoController {
    constructor(private readonly repo: MuestreoRepository) { }

    private handleError(e: unknown, res: Response) {
        console.error('[muestreo]', e);
        return res.status(400).json({ ok: false, error: e instanceof Error ? e.message : 'Error' });
    }

    getAll = async (req: Request, res: Response) => {
        try {
            const produccionId = req.query.produccionId ? Number(req.query.produccionId) : undefined;
            const qaId = req.query.qaId ? Number(req.query.qaId) : undefined;
            const list = await this.repo.findAll({ produccionId, qaId });
            return res.json({ ok: true, data: list });
        } catch (e) {
            return this.handleError(e, res);
        }
    };

    getById = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            if (Number.isNaN(id)) return res.status(400).json({ ok: false, error: 'id inválido' });

            const row = await this.repo.findById(id);
            if (!row) return res.status(404).json({ ok: false, error: 'No encontrado' });
            return res.json({ ok: true, data: row });
        } catch (e) {
            return this.handleError(e, res);
        }
    };

    create = async (req: Request, res: Response) => {
        const [err, dto] = CreateMuestreoDto.create(req.body ?? {});
        if (err) return res.status(400).json({ ok: false, error: err });

        try {
            const created = await this.repo.create(dto!.toPlainObject());
            return res.status(201).json({ ok: true, data: created });
        } catch (e) {
            return this.handleError(e, res);
        }
    };

    update = async (req: Request, res: Response) => {
        const [err, dto] = UpdateMuestreoDto.create({ ...req.body, id: Number(req.params.id) });
        if (err) return res.status(400).json({ ok: false, error: err });

        try {
            const updated = await this.repo.update(dto!.id, dto!.values);
            return res.json({ ok: true, data: updated });
        } catch (e) {
            return this.handleError(e, res);
        }
    };
}
