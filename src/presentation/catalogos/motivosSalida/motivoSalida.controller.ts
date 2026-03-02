import { Request, Response } from 'express';
import { prisma } from '../../../data/postgres';

export class MotivosSalidaController {

    getMotivos = async (req: Request, res: Response) => {
        try {
            const motivos = await prisma.motivoSalidaInventario.findMany({
                where: { estado: true },
                orderBy: { id: 'asc' },
            });
            return res.json({ ok: true, motivos });
        } catch (error) {
            return res.status(500).json({ ok: false, error: error instanceof Error ? error.message : "Internal Server Error" });
        }
    };

}
