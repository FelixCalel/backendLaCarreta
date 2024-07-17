import { FindOneDeuDto } from '../dtos/deu/buscar-deu.dto';
import { CreateDeuDto } from '../dtos/deu/crear-deu.dto';
import { UpdateDeuDto } from '../dtos/deu/update-deu.dto';
import { DeuEntity } from '../entities/deu.entity';

export abstract class DeuRepository {
    getAllInactives(): Promise<DeuEntity[]> {
        throw new Error('Method not implemented.');
    }
    
    delete(id: number): Promise<void> {
        throw new Error('Method not implemented.');
    }


    abstract create(createDeuDto: CreateDeuDto): Promise<DeuEntity>;

    abstract findById(findOneDeuDto: FindOneDeuDto): Promise<DeuEntity>;

    abstract updatedById(updateDeuDto: UpdateDeuDto): Promise<DeuEntity>;

    abstract getAllActives(): Promise<DeuEntity[]>;

    abstract getAll(): Promise<DeuEntity[]>;
    
}
