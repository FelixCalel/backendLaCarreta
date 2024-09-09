import { usuarioDataSource } from "../../domain/datasources/usuario.datasource";
import { ValidateUsuarioDto } from "../../domain/dtos/socios/auth_externos/validate-usuario.dto";

import { RecuperarClaveDto } from "../../domain/dtos/socios/auth_externos/recuperar_clave.dto";
import { UsuarioRepository } from "../../domain/repositories/usuario.repository";
import { Usuario } from "../../domain/entities/usuarios.entity";


export class UsuarioRepositoryImpl implements UsuarioRepository {

    constructor(
        private readonly datasoruce: usuarioDataSource
    ){}
    getAll(): Promise<Usuario[]> {
        throw new Error("Method not implemented.");
    }
    async recuperar_clave(dto: RecuperarClaveDto): Promise<boolean> {
        return await this.datasoruce.recuperar_clave(dto);
    }


    async validarAlta(dto: ValidateUsuarioDto): Promise<boolean>{
        return await this.datasoruce.validarAlta(dto);

    }

  

}