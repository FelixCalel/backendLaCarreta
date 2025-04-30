import { AsignarAMRepository } from "../../../repositories/produccion/asignarAM.repository";
import { ExisteMesaAsignadaUseCase } from "./interface";

export class ExisteMesaAsignada implements ExisteMesaAsignadaUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}

    async execute(id_mesa: number): Promise<boolean> {
        return await this.repository.existsMesaAsignada(id_mesa);
    }
}