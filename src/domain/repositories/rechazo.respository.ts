
import { Rechazo } from "../entities/rechazo.entity";

export interface RechazoRepository {
    findAll(): Promise<Rechazo[]>;
    findById(id: number): Promise<Rechazo | null>;
    create(data: Record<string, any>): Promise<Rechazo>;
    update(id: number, data: Record<string, any>): Promise<Rechazo>;
}
