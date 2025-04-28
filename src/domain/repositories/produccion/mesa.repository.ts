import { Mesa } from "../../entities/produccion/mesa.entities";

export abstract class MesaRepository {
    abstract getAll(): Promise<Mesa[]>;
    abstract getAllWithoutArea(): Promise<Mesa[]>;
}