// import { MesaRepository } from "../../../repositories/produccion/mesa.repository";
// import { Mesa } from "../../../entities/produccion/mesa.entities";
// import { GetMesaUseCase } from "../../mesa/get-mesa";

// export class GetMesaByArea implements GetMesaUseCase {
//     constructor(private readonly repository: MesaRepository) {}

//     async excute(): Promise<Mesa[]> {
//         try {
//             const mesas = await this.repository.getAllWithoutArea();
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
