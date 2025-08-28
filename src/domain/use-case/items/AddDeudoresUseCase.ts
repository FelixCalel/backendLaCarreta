import { ItemRepository } from "../../repositories/item.repository";

export class AddDeudoresUseCase {
    constructor(private readonly itemRepository: ItemRepository) { }

    async execute(params: { id: number; deudorIds: number[] }) {
        const { id, deudorIds } = params;
        return this.itemRepository.addDeudores(id, deudorIds);
    }
}
