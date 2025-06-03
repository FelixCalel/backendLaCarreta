import { prisma } from "../../../data/postgres";
import { CreateProcesoEtapaDto } from "../../../domain/dtos/procesoEtapa/CreateProcesoEtapaDto";
import { FindOneProcesoEtapaDto } from "../../../domain/dtos/procesoEtapa/FindOneProcesoEtapaDto";
import { UpdateProcesoEtapaDto } from "../../../domain/dtos/procesoEtapa/UpdateProcesoEtapaDto";
import { CreateProcesoEtapaDetDto } from "../../../domain/dtos/ProcesoEtapaDetallePedido/CreateProcesoEtapaDetDto";
import { FindOneProcesoEtapaDetDto } from "../../../domain/dtos/ProcesoEtapaDetallePedido/FindOneProcesoEtapaDet.Dto";
import { UpdateProcesoEtapaDetDto } from "../../../domain/dtos/ProcesoEtapaDetallePedido/UpdateProcesoEtapaDet.Dto";
import { ProcesoEtapa } from "../../../domain/entities/produccion/procesoEtapa.entity";
import { ProcesoEtapaDetallePedido } from "../../../domain/entities/produccion/procesoEtapaDetallePedido.entity";
import { LineaTiempoRepository } from "../../../domain/repositories/produccion/linea-tiempo.repository";
import { LineaTiempoDataSourceImpl } from "../../datasource/produccion/linea-tiempo.datasource.impl";


export class LineaTiempoRepositoryImpl implements LineaTiempoRepository {
    constructor(private readonly ds = new LineaTiempoDataSourceImpl()) { }

    /* ─── ProcesoEtapa ────────────────────────────────────────────────── */
    async getEtapas(): Promise<ProcesoEtapa[]> {
        const rows = await prisma.proceso_etapa.findMany();
        return rows.map(ProcesoEtapa.fromObject);
    }

    async getEtapaById(dto: FindOneProcesoEtapaDto) {
        const row = await prisma.proceso_etapa.findFirst({ where: { id: dto.id } });
        return row ? ProcesoEtapa.fromObject(row) : undefined;
    }

    async createEtapa(dto: CreateProcesoEtapaDto) {
        const row = await prisma.proceso_etapa.create({
            data: { ...dto, etapa_id: dto.etapa_id },
        });
        return ProcesoEtapa.fromObject(row);
    }

    async updateEtapa(dto: UpdateProcesoEtapaDto) {
        const { id, ...rest } = dto;
        const row = await prisma.proceso_etapa.update({
            where: { id },
            data: { ...rest, etapa_id: rest.etapa_id },
        });
        return ProcesoEtapa.fromObject(row);
    }

    async deleteEtapa(id: number) {
        await prisma.proceso_etapa.delete({ where: { id } });
    }

    /* ─── ProcesoEtapaDetallePedido ───────────────────────────────────── */
    async getDetalles(): Promise<ProcesoEtapaDetallePedido[]> {
        const rows = await prisma.proceso_etapa_detalle_Pedido.findMany();
        return rows.map(ProcesoEtapaDetallePedido.fromObject);
    }

    async getDetalleById(dto: FindOneProcesoEtapaDetDto) {
        const row = await prisma.proceso_etapa_detalle_Pedido.findFirst({
            where: { id: dto.id },
        });
        return row ? ProcesoEtapaDetallePedido.fromObject(row) : undefined;
    }

    async createDetalle(dto: CreateProcesoEtapaDetDto) {
        const row = await prisma.proceso_etapa_detalle_Pedido.create({
            data: { ...dto, etapa_id: dto.etapa_id },
        });
        return ProcesoEtapaDetallePedido.fromObject(row);
    }

    async updateDetalle(dto: UpdateProcesoEtapaDetDto) {
        const { id, ...rest } = dto;
        const row = await prisma.proceso_etapa_detalle_Pedido.update({
            where: { id },
            data: { ...rest, etapa_id: rest.etapa_id },
        });
        return ProcesoEtapaDetallePedido.fromObject(row);
    }

    async deleteDetalle(id: number) {
        await prisma.proceso_etapa_detalle_Pedido.delete({ where: { id } });
    }

    procesarPedidosEstado5() {
        return this.ds.procesarPedidosEstado5();
    }
}
