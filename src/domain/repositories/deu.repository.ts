import { FindOneDeuDto } from '../dtos/deu/buscar-deu.dto';
import { CreateDeuDto } from '../dtos/deu/crear-deu.dto';
import { UpdateDeuDto } from '../dtos/deu/update-deu.dto';
import { Deudor } from '../entities/deu.entity';

export abstract class DeuRepository {
    getAllInactives(): Promise<Deudor[]> {
        throw new Error('Method not implemented.');
    }

    delete(id: number): Promise<void> {
        throw new Error('Method not implemented.');
    }


    abstract create(createDeuDto: CreateDeuDto): Promise<Deudor>;

    abstract findById(findOneDeuDto: FindOneDeuDto): Promise<Deudor>;

    abstract updatedById(updateDeuDto: UpdateDeuDto): Promise<Deudor>;

    abstract getAllActives(): Promise<Deudor[]>;

    abstract getAll(): Promise<Deudor[]>;
    abstract findByCorrelativoOrNombre(correlativo?: string, nombre?: string): Promise<Deudor[]>;
    abstract getPaginated(page: number, limit: number): Promise<{ data: Deudor[], total: number }>;
}
