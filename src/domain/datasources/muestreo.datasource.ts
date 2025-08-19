import { Muestreo } from "../entities/muestreo.entity";

export abstract class MuestreoDataSource {
    abstract getAll(filters?: { produccionId?: number; qaId?: number }): Promise<Muestreo[]>;
    abstract getById(id: number): Promise<Muestreo | null>;
    abstract create(data: Record<string, any>): Promise<Muestreo>;
    abstract update(id: number, data: Record<string, any>): Promise<Muestreo>;
}
