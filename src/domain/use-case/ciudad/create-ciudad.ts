import { CreateCiudadDto } from "../../dtos/ciudad/create-ciudad";
import { Ciudad } from "../../entities/ciudad.entity";
import { CiudadRepository } from "../../repositories/ciudad.repository";
import { CreateCiudadUseCase } from "./ciudad.interface";


export class CreateCiudadCase implements CreateCiudadUseCase {
    constructor(
        private readonly repository: CiudadRepository
    ) { }

    execute(dto: CreateCiudadDto): Promise<Ciudad> {

        const result = this.repository.create(dto);
        try {
            console.log(result);
            return result
        } catch (error) {
            console.log("Error del servidor", error);
            return result;
        }
    }

}