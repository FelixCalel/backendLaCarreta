import { Item } from '../../entities/items.entity';
import { ItemRepository } from '../../repositories/item.repository';
import { GetAllItemUseCase } from './item.case.interface';

// Modifica la interfaz o el tipo de entrada aquí (sin crear un nuevo archivo, lo defines en línea)
export interface GetAllItemsParams {
    nombre?: string;
    codigo?: string;
    page?: number;
    pageSize?: number;
}

export class GetAllItemCase implements GetAllItemUseCase {
    constructor(private readonly repository: ItemRepository) { }

    // Actualiza execute para aceptar parámetros y retornará un arreglo de Item
    execute(params: GetAllItemsParams): Promise<Item[]> {
        return this.repository.getAll(params);
    }
}