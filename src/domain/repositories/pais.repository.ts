
import { CreatePaisDto } from "../dtos/pais/create-pais";
import { UpdatePaisDto } from "../dtos/pais/update.pais";
import { Pais } from "../entities/pais.entity";



export abstract class PaisRepository {

    abstract getAll(): Promise<Pais[]>;

    abstract create(crearPaisDto: CreatePaisDto ): Promise<Pais>;

    abstract updatedById( updatePaisDto: UpdatePaisDto ) : Promise<Pais>;

    delete(id: number): Promise<void> {
        throw new Error('Method not implemented.');
    }


}