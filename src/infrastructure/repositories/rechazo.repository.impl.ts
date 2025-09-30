
import { RechazoDataSource } from '../../domain/datasources/rechazo.datasource';
import { Rechazo } from '../../domain/entities/rechazo.entity';
import { RechazoRepository } from '../../domain/repositories/rechazo.respository';

export class RechazoRepositoryImpl implements RechazoRepository {
    constructor(private readonly ds: RechazoDataSource) { }

    findAll(): Promise<Rechazo[]> {
        return this.ds.getAll();
    }

    findById(id: number): Promise<Rechazo | null> {
        return this.ds.getById(id);
    }

    create(data: Record<string, any>): Promise<Rechazo> {
        return this.ds.create(data);
    }

    update(id: number, data: Record<string, any>): Promise<Rechazo> {
        return this.ds.update(id, data);
    }
}
