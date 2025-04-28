import { Mesa } from "../../entities/produccion/mesa.entities";

export abstract class MesaDataSource {
    abstract getAll(): Promise<Mesa[]>;
    abstract getAllWithoutArea(): Promise<Mesa[]>;
}
