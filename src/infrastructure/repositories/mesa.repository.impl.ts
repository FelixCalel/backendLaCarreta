import { MesaDataSource } from "../../domain/datasources/mesa.datasource";
import { CreateMesaDTO, UpdateMesaDTO } from "../../domain/dtos/mesa/mesa.dto";
import { Mesa } from "../../domain/entities/mesa.entities";
import { MesaRepository } from "../../domain/repositories/mesa.repository";


export class MesaRepositoryImpl implements MesaRepository {
    constructor(private readonly datasource: MesaDataSource) {}

    async CreateMesaDTO(dto: CreateMesaDTO): Promise<boolean> {
        try {   
            return await this.datasource.create(dto);
        } catch (error) {
            console.error("Error al crear la mesa en repository:", error);
            return false;
        }
    }

    async UpdateMesaDTO(dto: UpdateMesaDTO, id: number): Promise<boolean | void> {
        try {
            return await this.datasource.update(dto, id);
        } catch (error) {
            console.error("Error al actualizar la mesa:", error);
            throw new Error("Error al actualizar la mesa en repository.");
        }
    }

    async getById(id: number): Promise<Mesa | null> {
        return await this.datasource.getById(id);
    }

    async getAll(): Promise<Mesa[]> {
        try {
            const prismaMesas = await this.datasource.getAll();
            return prismaMesas.map((prismaMesa) => ({
                id: prismaMesa.id,
                name: prismaMesa.name,
                descripcion: prismaMesa.descripcion ?? "Sin descripcion",
                create_at: prismaMesa.create_at,
                update_at: prismaMesa.update_at,
                create_by: prismaMesa.create_by,
                update_by: prismaMesa.update_by,
                state: prismaMesa.state,
            }));
        } catch (error) {
            console.error("Error al obtener las mesas:", error);
            throw new Error("Error al obtener las mesas en repository.");
        }
    }
}