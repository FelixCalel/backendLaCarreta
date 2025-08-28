import { ItemRepository } from "../../repositories/item.repository";

export class RemoveDeudoresUseCase {
    constructor(private readonly itemRepository: ItemRepository) { }

    async execute(params: { id: number; deudorIds: number[] }) {
        const { id, deudorIds } = params;
        return this.itemRepository.removeDeudores(id, deudorIds);
    }
}
