// import { MesaRepositoryImpl } from "../../../infrastructure/repositories/produccion/mesa.repository.impl";
// import { MesaDataSourceImpl } from "../../../infrastructure/datasource/produccion/mesa.datasource.impl";
// import { GetMesa } from "../../../domain/use-case/produccion/mesa/get-mesa";
// import { GetMesaByArea } from "../../../domain/use-case/produccion/mesa/get-ByMesa-mesa";
// import { RequestHandler } from "express";


// const dataSource = new MesaDataSourceImpl();
// const repository = new MesaRepositoryImpl(dataSource);


// export class MesaController {
//     private readonly getMesaUseCase: GetMesa;
//     private readonly getAllMesaUseCase: GetMesaByArea;

//     constructor() {
//         this.getMesaUseCase = new GetMesa(repository);
//         this.getAllMesaUseCase = new GetMesaByArea(repository);
//     }

    

//     public getAllMesa: RequestHandler = async (req, res) => {
//         try {
//             const mesas = await this.getMesaUseCase.excute();
//             res.status(200).json(mesas);
//         } catch (error) {
//             console.error("Error getting mesas:", error);
//             res.status(500).json({ message: "Internal server error" });
//         }
//     };

//     public getAllMesaWithoutArea: RequestHandler = async (req, res) => {
//         try {
//             const mesas = await this.getAllMesaUseCase.excute();
//             res.status(200).json(mesas);
//         } catch (error) {
//             console.error("Error getting mesas without area:", error);
//             res.status(500).json({ message: "Internal server error" });
//         }
//     };
// }