import { ValidateUsuarioDto } from "../dtos/socios/auth_externos/validate-usuario.dto";
import { RecuperarClaveDto } from "../dtos/socios/auth_externos/recuperar_clave.dto";
import { Usuario } from "../entities/usuarios.entity";





export abstract class UsuarioRepository {

    abstract getAll(): Promise<Usuario[]>;
    abstract buscarPorCorreo(correo: string): Promise<Usuario | null>;
    abstract actualizarUsuario(id: number, data: Partial<Usuario>): Promise<Usuario | null>;
    abstract getUsuarioById(id: number): Promise<Usuario | null>;
    abstract validarAlta(dto: ValidateUsuarioDto): Promise<boolean>
    abstract recuperar_clave(dto: RecuperarClaveDto): Promise<boolean>

}