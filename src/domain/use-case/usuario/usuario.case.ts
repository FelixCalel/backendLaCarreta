import { Usuario } from "../../entities/usuarios.entity";

export interface GetAllUsuarioUseCase {
    execute(): Promise<Usuario[]>;
}
