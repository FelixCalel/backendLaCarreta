import { GrupoDataSource } from "../../domain/datasources/grupo.datasource";
import { GrupoRepository } from "../../domain/repositories/grupo.repository";



export class GrupoRepositoryImpl implements GrupoRepository {
    constructor(private readonly datasource: GrupoDataSource) {}


    async getById(id: number) {
        try {
            const grupo = await this.datasource.getById(id);
            if (!grupo) return null;
            return {
                id: grupo.id,
                name: grupo.name,
                create_at: grupo.create_at,
                update_at: grupo.update_at,
                create_by: grupo.create_by,
                update_by: grupo.update_by,
                state: grupo.state,
            };
        }
        catch (error) {
            console.error("Error al obtener los grupod por ID:", error);
            throw new Error("Error al obtener los grupos por ID.");
        }
    }

    async getAll() {
        try {
            const prismaGrupo = await this.datasource.getAll();
            return prismaGrupo.map((prismaGrupo) => ({
                id: prismaGrupo.id,
                name: prismaGrupo.name,
                create_at: prismaGrupo.create_at,
                update_at: prismaGrupo.update_at,
                create_by: prismaGrupo.create_by,
                update_by: prismaGrupo.update_by,
                state: prismaGrupo.state,
            }));
        } catch (error) {
            console.error("Error al obtener los grupos:", error);
            throw new Error("Error al obtener los grupos en repository.");
        }
    }
}