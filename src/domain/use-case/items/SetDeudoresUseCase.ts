import { ItemRepository } from "../../repositories/item.repository";

export class SetDeudoresUseCase {
    constructor(private readonly itemRepository: ItemRepository) { }

    async execute(params: { id: number; deudorIds: number[] }) {
        const { id, deudorIds } = params;
        return this.itemRepository.setDeudores(id, deudorIds);
    }
}
