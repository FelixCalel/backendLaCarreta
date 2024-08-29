import { UpdateEstadoDto } from "../dtos/estado/actualizar.estado.dto";
import { CreateEstadoDto } from "../dtos/estado/crear.estado.dto";
import { Estado } from "../entities/estado.entity";


export abstract class  EstadoDatasource {
    abstract delete(id: number): Promise<void>; 

    abstract getAll() : Promise<Estado[]>;

    abstract create(createDeuDto: CreateEstadoDto): Promise<Estado>;

    abstract updatedById(updateDeuDto: UpdateEstadoDto): Promise<Estado>;  // Añade este método

}