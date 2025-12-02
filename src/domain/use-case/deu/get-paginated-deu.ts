import { DeuRepository } from "../../repositories/deu.repository";

export class GetPaginatedDeuCase {
    constructor(private readonly repository: DeuRepository) { }

    async execute(page: number, limit: number) {
        return this.repository.getPaginated(page, limit);
    }
}
