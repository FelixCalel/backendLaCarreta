import { LineaTiempoRepository } from "../../../repositories/produccion/linea-tiempo.repository";

export interface ResultadoProceso {
    procesados: number;
    errores: string[];
}

export class ProcessPedidosCase {
    constructor(
        private readonly repository: LineaTiempoRepository
    ) { }

    async execute(): Promise<ResultadoProceso> {
        return await this.repository.procesarPedidosEstado5();
    }
}
