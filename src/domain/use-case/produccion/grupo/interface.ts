import { Grupo } from "../../../entities/produccion/grupo.entities";

export interface GetGrupoUseCase {
    execute(): Promise<Grupo[]>;    
}