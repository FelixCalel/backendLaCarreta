
import { Rechazo } from "../entities/rechazo.entity";

export abstract class RechazoDataSource {
    abstract getAll(): Promise<Rechazo[]>;
    abstract getById(id: number): Promise<Rechazo | null>;
    abstract create(data: Record<string, any>): Promise<Rechazo>;
    abstract update(id: number, data: Record<string, any>): Promise<Rechazo>;
}
