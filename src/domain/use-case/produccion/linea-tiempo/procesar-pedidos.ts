import { LineaTiempoRepository } from "../../../repositories/produccion/linea-tiempo.repository";

export class ProcesarPedidosLineaTiempoCase {
    constructor(private readonly repo: LineaTiempoRepository) { }

    execute() {
        return this.repo.procesarPedidosEstado5();
    }
}
