import { Deudor } from '../entities/deu.entity';
import { CreateDeuDto } from '../dtos/deu/crear-deu.dto';
import { FindOneDeuDto } from '../dtos/deu/buscar-deu.dto';
import { UpdateDeuDto } from '../dtos/deu/update-deu.dto';

export abstract class DeuDatasource {
    abstract create(createDeuDto: CreateDeuDto): Promise<Deudor>;

    abstract findById(findOneDeuDto: FindOneDeuDto): Promise<Deudor>;

    abstract getAllActives(): Promise<Deudor[]>;

    abstract getAll(): Promise<Deudor[]>;

    abstract updatedById(updateDeuDto: UpdateDeuDto): Promise<Deudor>;  // Añade este método

    abstract delete(id: number): Promise<void>;

    abstract getAllInactives(): Promise<Deudor[]>;

    abstract findByCorrelativoOrNombre(correlativo?: string, nombre?: string): Promise<Deudor[]>;

    abstract getPaginated(page: number, limit: number): Promise<{ data: Deudor[], total: number }>;

}
