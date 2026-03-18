import { Prisma, PrismaClient } from "@prisma/client";
import { prismaClientOptions } from "../../config/prisma-client-options";
const prisma = new PrismaClient(prismaClientOptions);

export function getISOWeekNumber(date: Date): number {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const day = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
    return weekNo;
}

export function extractDigits(s: string): string {
    const match = s.match(/\d+/g);
    return match ? match.join("") : "";
}

export async function generateTrazabilidad(
    deudorId: number,
    date: Date = new Date()
): Promise<string> {
    const deudor = await prisma.deudor.findUnique({
        where: { id: deudorId },
        select: { correlativo: true },
    });
    if (!deudor?.correlativo) {
        throw new Error(`Deudor ${deudorId} sin correlativo`);
    }

    const code = extractDigits(deudor.correlativo);
    const week = String(getISOWeekNumber(date)).padStart(2, "0");
    const isoDay = String(date.getDay() === 0 ? 7 : date.getDay());
    const posSemana = week[0] + isoDay + week[1];

    return code + posSemana;
}

export function generateTrazabilidadTx(
    tx: Prisma.TransactionClient,
    deudorId: number,
    date: Date = new Date()
) {
    return tx.deudor.findUnique({
        where: { id: deudorId },
        select: { correlativo: true },
    }).then((deudor) => {
        if (!deudor?.correlativo) {
            throw new Error(`Deudor ${deudorId} sin correlativo`);
        }
        const code = extractDigits(deudor.correlativo);
        const week = String(getISOWeekNumber(date)).padStart(2, "0");
        const isoDay = String(date.getDay() === 0 ? 7 : date.getDay());
        const posSemana = week[0] + isoDay + week[1];
        return code + posSemana;
    });
}
