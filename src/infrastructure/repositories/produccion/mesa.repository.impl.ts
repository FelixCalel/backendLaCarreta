// import { MesaDataSourceImpl } from "../../../infrastructure/datasource/produccion/mesa.datasource.impl";
// import { Mesa } from "../../../domain/entities/produccion/mesa.entities";
// import { MesaRepository } from "../../../domain/repositories/produccion/mesa.repository";


// export class MesaRepositoryImpl implements MesaRepository {
//     constructor(private readonly datasource: MesaDataSourceImpl) {}

//     async getAll(): Promise<Mesa[]> {
//         try {
//             const prismaMesas = await this.datasource.getAll();
//             return prismaMesas.map((prismaMesa) => ({
//                 id: prismaMesa.id,
//                 name: prismaMesa.name,
//                 descripcion: prismaMesa.descripcion ?? "Sin descripcion",
//                 create_at: prismaMesa.create_at,
//                 update_at: prismaMesa.update_at,
//                 create_by: prismaMesa.create_by,
//                 update_by: prismaMesa.update_by,
//                 state: prismaMesa.state,
//             }));
//         } catch (error) {
//             console.error("Error al obtener las mesas:", error);
//             throw new Error("Error al obtener las mesas en repository.");
//         }
//     }

//     async getAllWithoutArea(): Promise<Mesa[]> {
//         try {
//             const mesas = await this.datasource.getAllWithoutArea();
//             return mesas.map((mesa) => Mesa.fromObject(mesa));
//         } catch (error) {
//             console.error("Error al obtener las mesas sin area:", error);
//             throw new Error("Error al obtener las mesas sin area en repository.");
//         }
//     }
// }