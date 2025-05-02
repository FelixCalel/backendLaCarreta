import { Grupo } from '../../../entities/produccion/grupo.entities';
import { GrupoRepository } from '../../../repositories/produccion/grupo.repository';
import { GetGrupoUseCase } from './interface';

export class GetGrupo implements GetGrupoUseCase {
    constructor(private readonly repository: GrupoRepository) {}

    async execute(): Promise<Grupo[]> {
        try {
            const grupo = await this.repository.getAll();
            return grupo.map((grupo) => Grupo.fromObject(grupo));
        } catch (error) {
            console.error('Error al obtener los grupos:', error);
            throw new Error('Error al obtener los grupos.');
        }
    }
}   