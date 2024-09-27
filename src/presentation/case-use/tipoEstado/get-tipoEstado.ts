import { TipoEstado } from "../../../domain/entities/TipoEstado.entity";
import { TipoEstadoRepository } from "../../../domain/repositories/tipoEstado.repository";
import { GetAllTipoEstadoUseCase } from "../../../domain/use-case/tipoEstado/tipoEstado.Case";

export class GetAllTipoEstadoCase implements GetAllTipoEstadoUseCase {

    constructor(
        private readonly repository: TipoEstadoRepository
    ){}

    async execute(): Promise<TipoEstado[]> {
        try {
            const tipoEstados = await this.repository.getAll();
            console.log('Tipos de Estado obtenidos:', tipoEstados);
            return tipoEstados;
        } catch (error) {
            console.error('Error al obtener todos los tipos de estado:', error);
            throw new Error('Error al obtener los tipos de estado');
        }
    }
}
