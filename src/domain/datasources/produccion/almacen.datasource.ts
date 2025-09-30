import { ProdAlmacen } from '../../entities/produccion/prod-almacen.entity';

export interface AlmacenDatasource {
    getAll(): Promise<ProdAlmacen[]>;
}
