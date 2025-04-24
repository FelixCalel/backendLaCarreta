import { CategoriaDataSource } from "../../domain/datasources/categoria.datasource";
import { Categoria } from "../../domain/entities/categoria.entities";
import { CategoriaRepository } from "../../domain/repositories/categoria.repository";


export class CategoriaRepositoryImpl implements CategoriaRepository {
    constructor(private readonly datasource: CategoriaDataSource) {}


    async getById(id: number): Promise<Categoria | null> {
        try {
            const categoria = await this.datasource.getById(id);
            if (!categoria) return null;
            return {
                id: categoria.id,
                name: categoria.name,
                create_at: categoria.create_at,
                update_at: categoria.update_at,
                create_by: categoria.create_by,
                update_by: categoria.update_by,
                state: categoria.state,
            };
        }
        catch (error) {
            console.error("Error al obtener la categoría por ID:", error);
            throw new Error("Error al obtener la categoría por ID.");
        }
    }

    async getAll(): Promise<Categoria[]> {
        try {
            const prismaCategorias = await this.datasource.getAll();
            return prismaCategorias.map((prismaCategoria) => ({
                id: prismaCategoria.id,
                name: prismaCategoria.name,
                create_at: prismaCategoria.create_at,
                update_at: prismaCategoria.update_at,
                create_by: prismaCategoria.create_by,
                update_by: prismaCategoria.update_by,
                state: prismaCategoria.state,
            }));
        } catch (error) {
            console.error("Error al obtener las categorias:", error);
            throw new Error("Error al obtener las categorias en repository.");
        }
    }
}