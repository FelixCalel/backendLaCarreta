import { ItemRepository } from "../../repositories/item.repository";

export class UpdateItemStatusUseCase {
    constructor(private readonly itemRepository: ItemRepository) { }

    public async execute({ id, estaActivo }: { id: number; estaActivo: boolean }) {
        if (!id || isNaN(id)) {
            throw new Error("El ID proporcionado no es válido.");
        }
        if (typeof estaActivo !== "boolean") {
            throw new Error("El valor de 'estaActivo' debe ser un booleano.");
        }

        const updatedProduct = await this.itemRepository.updateStatus(id, estaActivo);
        return updatedProduct;
    }
}
