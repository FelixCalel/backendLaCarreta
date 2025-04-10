import { Item } from '../../../domain/entities/items.entity';
import { ItemRepository } from '../../../domain/repositories/item.repository';
import { GetAllItemUseCase } from '../../../domain/use-case/items/item.case';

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