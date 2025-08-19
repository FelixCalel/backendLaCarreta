import { Muestreo } from "../entities/muestreo.entity";

export interface MuestreoRepository {
    findAll(filters?: { produccionId?: number; qaId?: number }): Promise<Muestreo[]>;
    findById(id: number): Promise<Muestreo | null>;
    create(data: Record<string, any>): Promise<Muestreo>;
    update(id: number, data: Record<string, any>): Promise<Muestreo>;
}
