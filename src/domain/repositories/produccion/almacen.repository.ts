import { ProdAlmacen } from '../../entities/produccion/prod-almacen.entity';

export interface AlmacenRepository {
    getAll(): Promise<ProdAlmacen[]>;
}
