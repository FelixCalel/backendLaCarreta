import { Usuario } from "@prisma/client";
import { ValidateUsuarioDto } from "../../../../domain/dtos/socios/auth_externos/validate-usuario.dto";
import { usuarioRepository } from "../../../../domain/repositories/usuario.repository";





export interface ValidarUsuarioEmailCaseUso {

    execute(dto: ValidateUsuarioDto): Promise<Boolean>

}

export class AltaUsuario implements ValidarUsuarioEmailCaseUso{

    constructor(
        private readonly repository: usuarioRepository
    ){}

    execute(dto: ValidateUsuarioDto ): Promise<Boolean>{

        return this.repository.validarAlta(dto);
    }


}