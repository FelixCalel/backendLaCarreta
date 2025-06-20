// import { Mesa } from "../../../entities/produccion/mesa.entities";
// import { MesaRepository } from "../../repositories/mesa.repository";

// export interface GetMesaUseCase {
//     excute(): Promise<Mesa[]>;
// }

// export class GetMesa implements GetMesaUseCase {
//     constructor(private readonly repository: MesaRepository) {}

//     async excute(): Promise<Mesa[]> {
//         try {
//             const mesas = await this.repository.getAll();
//             if (!Array.isArray(mesas)) {
//                 throw new Error("No se encontraron mesas.");
//             }
//             return mesas.map((mesa) => Mesa.fromObject(mesa));
//         } catch (error) {
//             console.error("Error al obtener las mesas:", error);
//             throw new Error("Error al obtener las mesas.");
//         }
//     }
// }