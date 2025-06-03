import { CreateProcesoEtapaDto } from "../../dtos/procesoEtapa/CreateProcesoEtapaDto";
import { FindOneProcesoEtapaDto } from "../../dtos/procesoEtapa/FindOneProcesoEtapaDto";
import { UpdateProcesoEtapaDto } from "../../dtos/procesoEtapa/UpdateProcesoEtapaDto";
import { CreateProcesoEtapaDetDto } from "../../dtos/ProcesoEtapaDetallePedido/CreateProcesoEtapaDetDto";
import { FindOneProcesoEtapaDetDto } from "../../dtos/ProcesoEtapaDetallePedido/FindOneProcesoEtapaDet.Dto";
import { UpdateProcesoEtapaDetDto } from "../../dtos/ProcesoEtapaDetallePedido/UpdateProcesoEtapaDet.Dto";
import { ProcesoEtapa } from "../../entities/produccion/procesoEtapa.entity";
import { ProcesoEtapaDetallePedido } from "../../entities/produccion/procesoEtapaDetallePedido.entity";

export abstract class LineaTiempoRepository {
    abstract getEtapas(): Promise<ProcesoEtapa[]>;
    abstract getEtapaById(dto: FindOneProcesoEtapaDto): Promise<ProcesoEtapa | undefined>;
    abstract createEtapa(dto: CreateProcesoEtapaDto): Promise<ProcesoEtapa>;
    abstract updateEtapa(dto: UpdateProcesoEtapaDto): Promise<ProcesoEtapa>;
    abstract deleteEtapa(id: number): Promise<void>;

    abstract getDetalles(): Promise<ProcesoEtapaDetallePedido[]>;
    abstract getDetalleById(dto: FindOneProcesoEtapaDetDto): Promise<ProcesoEtapaDetallePedido | undefined>;
    abstract createDetalle(dto: CreateProcesoEtapaDetDto): Promise<ProcesoEtapaDetallePedido>;
    abstract updateDetalle(dto: UpdateProcesoEtapaDetDto): Promise<ProcesoEtapaDetallePedido>;
    abstract deleteDetalle(id: number): Promise<void>;

    abstract procesarPedidosEstado5(): Promise<{ procesados: number; errores: string[] }>;
}
