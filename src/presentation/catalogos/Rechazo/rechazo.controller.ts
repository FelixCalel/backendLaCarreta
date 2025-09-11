
import { Request, Response } from 'express';
import { RechazoRepository } from '../../../domain/repositories/rechazo.respository';
import { CreateRechazoDto } from '../../../domain/dtos/catalogos/rechazo/create-rechazo.dto';
import { UpdateRechazoDto } from '../../../domain/dtos/catalogos/rechazo/update-rechazo.dto';

export class RechazoController {
    constructor(private readonly repo: RechazoRepository) { }

    private handleError(e: unknown, res: Response) {
        console.error('[rechazo]', e);
        return res.status(400).json({ ok: false, error: e instanceof Error ? e.message : 'Error' });
    }

    getAll = async (req: Request, res: Response) => {
        try {
            const list = await this.repo.findAll();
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
        const [err, dto] = CreateRechazoDto.create(req.body ?? {});
        if (err) return res.status(400).json({ ok: false, error: err });

        try {
            const created = await this.repo.create(dto!.toPlainObject());
            return res.status(201).json({ ok: true, data: created });
        } catch (e) {
            return this.handleError(e, res);
        }
    };

    update = async (req: Request, res: Response) => {
        const [err, dto] = UpdateRechazoDto.create({ ...req.body, id: Number(req.params.id) });
        if (err) return res.status(400).json({ ok: false, error: err });

        try {
            const updated = await this.repo.update(dto!.id, dto!.values);
            return res.json({ ok: true, data: updated });
        } catch (e) {
            return this.handleError(e, res);
        }
    };
}
