import { prisma } from "../../config/database";
import { QaPedidoDataSource } from "../../domain/datasources/qa.datasource";
import { QaPedido } from "../../domain/entities/QA.entity";

const DEFAULT_MUESTREO_TEMP = "-";
const DEFAULT_MUESTREO_DECISION = "PENDIENTE";

export class QaPedidoDataSourceImpl implements QaPedidoDataSource {

    async getAll(): Promise<QaPedido[]> {
        const rows = await prisma.qa_pedido.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                unidadMedida: { select: { unidad: true } },
                lote: { select: { tarima: true } },
            },
        });
        return rows.map(QaPedido.fromPrisma);
    }

    async getById(id: number): Promise<QaPedido | null> {
        const row = await prisma.qa_pedido.findUnique({
            where: { id },
            include: {
                unidadMedida: { select: { unidad: true } },
                lote: { select: { tarima: true } },
            },
        });
        return row ? QaPedido.fromPrisma(row) : null;
    }

    async create(data: Record<string, any>): Promise<QaPedido> {
        const {
            pedidoProduccionId, loteId, caracteristicas, cantidad,
            id_unidadMedida, observaciones, estado = true,
            createdBy, updatedBy
        } = data;

        return await prisma.$transaction(async (tx) => {
            const muestreo = await tx.muestreo.create({
                data: {
                    transporte_inocuidad: false,
                    personal_inocuidad: false,
                    producto_inocuidad: false,
                    temperatura_transporte: false,
                    etiquetado: false,
                    porcentaje: 0,
                    resultado: "",
                    brix_promedio: 0,
                    temperatura: DEFAULT_MUESTREO_TEMP,
                    desicion: DEFAULT_MUESTREO_DECISION,
                    createdBy,
                    updatedBy,
                },
            });

            const created = await tx.qa_pedido.create({
                data: {
                    pedidoProduccionId,
                    loteId,
                    caracteristicas,
                    cantidad,
                    id_unidadMedida,
                    observaciones: observaciones ?? null,
                    estado,
                    muestreoId: muestreo.id,
                    createdBy,
                    updatedBy,
                },
                include: {
                    unidadMedida: { select: { unidad: true } },
                    lote: { select: { tarima: true } },
                },
            });

            return QaPedido.fromPrisma(created);
        });
    }

    async update(id: number, data: Record<string, any>): Promise<QaPedido> {
        const updated = await prisma.qa_pedido.update({
            where: { id },
            data: {
                ...(data.caracteristicas !== undefined ? { caracteristicas: data.caracteristicas } : {}),
                ...(data.cantidad !== undefined ? { cantidad: Number(data.cantidad) } : {}),
                ...(data.id_unidadMedida !== undefined ? { id_unidadMedida: Number(data.id_unidadMedida) } : {}),
                ...(data.observaciones !== undefined ? { observaciones: data.observaciones } : {}),
                ...(data.estado !== undefined ? { estado: Boolean(data.estado) } : {}),
                ...(data.muestreoId !== undefined ? { muestreoId: Number(data.muestreoId) } : {}),
                ...(data.updatedBy !== undefined ? { updatedBy: Number(data.updatedBy) } : {}),
                updatedAt: new Date(),
            },
            include: {
                unidadMedida: { select: { unidad: true } },
                lote: { select: { tarima: true } },
            },
        });
        return QaPedido.fromPrisma(updated);
    }

    async remove(id: number, usuarioId: number): Promise<QaPedido> {
        const updated = await prisma.qa_pedido.update({
            where: { id },
            data: { estado: false, updatedBy: usuarioId, updatedAt: new Date() },
            include: {
                unidadMedida: { select: { unidad: true } },
                lote: { select: { tarima: true } },
            },
        });
        return QaPedido.fromPrisma(updated);
    }

    async seedFromSAP(usuarioId: number, produccionId?: number): Promise<{
        procesados: number;
        creadosQA: number;
        creadosLotes: number;
        creadosMuestreo: number;
        errores: string[];
    }> {
        const producciones = await prisma.prod_pedido_produccion.findMany({
            where: {
                ...(produccionId ? { id: produccionId } : {}),
                estadoSAP: true,
                state: true,
            },
            include: {
                unidadMedida: true,
                lote: true,
            },
        });

        let creadosQA = 0, creadosLotes = 0, creadosMuestreo = 0;
        const errores: string[] = [];

        for (const prod of producciones) {
            try {
                await prisma.$transaction(async (tx) => {
                    let lotes = await tx.lote.findMany({ where: { pedidoProduccionId: prod.id } });
                    if (lotes.length === 0) {
                        const nuevo = await tx.lote.create({
                            data: {
                                pedidoProduccionId: prod.id,
                                tarima: 1,
                                createdBy: usuarioId,
                                updatedBy: usuarioId,
                            },
                        });
                        lotes = [nuevo];
                        creadosLotes++;
                    }

                    for (const l of lotes) {
                        const existeQA = await tx.qa_pedido.findFirst({ where: { loteId: l.id } });
                        if (existeQA) continue;

                        const mu = await tx.muestreo.create({
                            data: {
                                transporte_inocuidad: false,
                                personal_inocuidad: false,
                                producto_inocuidad: false,
                                temperatura_transporte: false,
                                etiquetado: false,
                                porcentaje: 0,
                                resultado: "",
                                brix_promedio: 0,
                                temperatura: DEFAULT_MUESTREO_TEMP,
                                desicion: DEFAULT_MUESTREO_DECISION,
                                createdBy: usuarioId,
                                updatedBy: usuarioId,
                            },
                        });
                        creadosMuestreo++;

                        const cantidadRaw = (prod.cantidadUnidad ?? prod.cantidad) as any;
                        const cantidadInt = cantidadRaw ? Number(cantidadRaw) : 0;

                        await tx.qa_pedido.create({
                            data: {
                                pedidoProduccionId: prod.id,
                                loteId: l.id,
                                caracteristicas: `Auto-QA (SAP=true) prod=${prod.id}`,
                                cantidad: Math.max(0, Math.floor(cantidadInt)),
                                id_unidadMedida: prod.id_unidadMedida,
                                observaciones: null,
                                estado: true,
                                muestreoId: mu.id,
                                createdBy: usuarioId,
                                updatedBy: usuarioId,
                            },
                        });
                        creadosQA++;
                    }
                });
            } catch (err: any) {
                errores.push(`prod ${prod.id}: ${err?.message || err}`);
            }
        }

        return {
            procesados: producciones.length,
            creadosQA,
            creadosLotes,
            creadosMuestreo,
            errores,
        };
    }
}
