import { asignarRMOPRepository } from "../../repositories/asignarRMOP.repository";
import { AsignarRoleOpcionPermiso } from "../../entities/asignar_role_modulo_opcion_permiso.entity";

// Interfaz del caso de uso
export interface GetValidarUsuarioUseCase {
    execute(id: number): Promise<AsignarRoleOpcionPermiso[]>;
}

export class GetValidarUsuario {
    constructor(private readonly repository: asignarRMOPRepository) {}

    async execute(id: number, ruta: string): Promise<boolean> {
        return await this.repository.getValidarUsuario(id, ruta); 
    }
}
