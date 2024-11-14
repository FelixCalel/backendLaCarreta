import { Usuario } from "../../../domain/entities/usuarios.entity";
import { UsuarioRepository } from "../../../domain/repositories/usuario.repository";
import { GetAllUsuarioUseCase } from "../../../domain/use-case/usuario/usuario.case";


export class GetAllUsuarioCase implements GetAllUsuarioUseCase {

    constructor(
        private readonly repository: UsuarioRepository
    ){}

    execute(): Promise<Usuario[]> {
        return this.repository.getAll()
    }
}