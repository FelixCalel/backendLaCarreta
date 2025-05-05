import { Usuario } from "../../entities/usuarios.entity";
import { UsuarioRepository } from "../../repositories/usuario.repository";
import { GetAllUsuarioUseCase } from "./usuario.case.interface";


export class GetAllUsuarioCase implements GetAllUsuarioUseCase {

    constructor(
        private readonly repository: UsuarioRepository
    ){}

    execute(): Promise<Usuario[]> {
        return this.repository.getAll()
    }
}