import { UpdateEstadoDto } from "../dtos/estado/actualizar.estado.dto";
import { CreateEstadoDto } from "../dtos/estado/crear.estado.dto";
import { Estado } from "../entities/estado.entity";


export abstract class EstadoRepository {

    abstract getAll(): Promise<Estado[]>;

    abstract create(crearPaisDto: CreateEstadoDto ): Promise<Estado>;

    abstract updatedById( updatePaisDto: UpdateEstadoDto ) : Promise<Estado>;

    delete(id: number): Promise<void> {
        throw new Error('Method not implemented.');
    }


}