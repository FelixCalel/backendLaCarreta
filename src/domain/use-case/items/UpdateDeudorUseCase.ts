import { ItemRepository } from "../../repositories/item.repository";

export class UpdateDeudorUseCase {
    constructor(private readonly itemRepository: ItemRepository) { }

    public async execute({ id, deuId }: { id: number; deuId: number | null }) {
        const updatedProduct = await this.itemRepository.updateDeudor(id, deuId);
        return updatedProduct;
    }
}
