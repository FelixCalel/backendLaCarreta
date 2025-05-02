import { CategoriaRepository } from '../../../domain/repositories/produccion/categoria.repository';
import { Categoria } from '../../../domain/entities/produccion/categoria.entities';
import { CategoriaDataSourceImpl } from '../../datasource/produccion/categoria.datasource.impl';

export class CategoriaRepositoryImpl implements CategoriaRepository {
    constructor(private readonly categoriaDataSource: CategoriaDataSourceImpl) {}

    async getAll(): Promise<Categoria[]> {
        const categorias = await this.categoriaDataSource.getAll();
        return categorias.map(Categoria.fromObject);
    }
}