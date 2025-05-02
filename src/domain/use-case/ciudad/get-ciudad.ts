import { Ciudad } from "../../entities/ciudad.entity";
import { CiudadRepository } from "../../repositories/ciudad.repository";
import { GetAllCiudadUseCase } from "./ciudad.interface";

export class GetAllCiudadCase implements GetAllCiudadUseCase {

    constructor(
        private readonly repository: CiudadRepository
    ){}

    execute(): Promise<Ciudad[]> {
        return this.repository.getAll()
    }
}