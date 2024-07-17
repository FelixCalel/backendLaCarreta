import { DeuEntity } from '../entities/deu.entity';
import { CreateDeuDto } from '../dtos/deu/crear-deu.dto';
import { FindOneDeuDto } from '../dtos/deu/buscar-deu.dto';
import { UpdateDeuDto } from '../dtos/deu/update-deu.dto';

export abstract class DeuDatasource {
    abstract create(createDeuDto: CreateDeuDto): Promise<DeuEntity>;

    abstract findById(findOneDeuDto: FindOneDeuDto): Promise<DeuEntity>;

    abstract getAllActives(): Promise<DeuEntity[]>;

    abstract getAll(): Promise<DeuEntity[]>;

    abstract updatedById(updateDeuDto: UpdateDeuDto): Promise<DeuEntity>;  // Añade este método

    abstract delete(id: number): Promise<void>;

    abstract getAllInactives(): Promise<DeuEntity[]>;
    
}
