import { Usuario } from "@prisma/client";
import { usuarioDataSource } from "../../domain/datasources/usuario.datasource";
import { ValidateUsuarioDto } from "../../domain/dtos/socios/auth_externos/validate-usuario.dto";

import { usuarioRepository } from "../../domain/repositories/usuario.repository";
import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";


export class UsuarioRepositoryImpl implements usuarioRepository {

    constructor(
        private readonly datasoruce: usuarioDataSource
    ){}
    async recuperar_clave(dto: RecuperarClaveDto): Promise<boolean> {
        return await this.datasoruce.recuperar_clave(dto);
    }


    async validarAlta(dto: ValidateUsuarioDto): Promise<boolean>{
        return await this.datasoruce.validarAlta(dto);

    }

  

}