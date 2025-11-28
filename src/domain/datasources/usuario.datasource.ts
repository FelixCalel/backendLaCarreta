import { Usuario } from "@prisma/client";
import { ValidateUsuarioDto } from "../dtos/socios/auth_externos/validate-usuario.dto";
import { RecuperarClaveDto } from "../dtos/socios/auth_externos/recuperar_clave.dto";


export abstract class usuarioDataSource {

    abstract validarAlta(dto: ValidateUsuarioDto): Promise<boolean>;
    abstract recuperar_clave(dto: RecuperarClaveDto): Promise<boolean>;
    abstract actualizarRolUsuario(userId: number, rolId: number): Promise<Usuario | null>;

    abstract buscarPorCorreo(correo: string): Promise<Usuario | null>;
    abstract actualizarUsuario(id: number, data: Partial<Usuario>): Promise<Usuario | null>;
    abstract getUsuarioById(id: number): Promise<Usuario | null>;

}