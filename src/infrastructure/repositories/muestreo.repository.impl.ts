import { MuestreoDataSource } from '../../domain/datasources/muestreo.datasource';
import { Muestreo } from '../../domain/entities/muestreo.entity';
import { MuestreoRepository } from '../../domain/repositories/muestreo.respository';

export class MuestreoRepositoryImpl implements MuestreoRepository {
    constructor(private readonly ds: MuestreoDataSource) { }

    findAll(filters?: { produccionId?: number; qaId?: number }): Promise<Muestreo[]> {
        return this.ds.getAll(filters);
    }

    findById(id: number): Promise<Muestreo | null> {
        return this.ds.getById(id);
    }

    create(data: Record<string, any>): Promise<Muestreo> {
        return this.ds.create(data);
    }

    update(id: number, data: Record<string, any>): Promise<Muestreo> {
        return this.ds.update(id, data);
    }
}
