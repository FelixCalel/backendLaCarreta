import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { prismaClientOptions } from '../../../config/prisma-client-options';

const prisma = new PrismaClient(prismaClientOptions);

export class UnidadMedidaController {
    public getAll = async (req: Request, res: Response) => {
        try {
            const unidades = await prisma.prod_unidad_medida.findMany({
                where: { state: true },
                select: { id: true, unidad: true }
            });
            return res.json(unidades);
        } catch (error) {
            console.error("Error fetching unidad de medida:", error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    };
}
