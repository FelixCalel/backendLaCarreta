import { CreatePaisDto } from "../dtos/pais/create-pais";
import { UpdatePaisDto } from "../dtos/pais/update.pais";
import { Pais } from "../entities/pais.entity";



export abstract class  PaisDatasource {
    abstract delete(id: number): Promise<void>; 

    abstract getAll() : Promise<Pais[]>;

    abstract create(createDeuDto: CreatePaisDto): Promise<Pais>;

    abstract updatedById(updateDeuDto: UpdatePaisDto): Promise<Pais>;  // Añade este método

}