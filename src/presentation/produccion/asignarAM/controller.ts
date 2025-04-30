import { Request, Response } from "express";
import { AsignarAMRepositoryImpl } from "../../../infrastructure/repositories/produccion/asignarAM.repository.impl";
import { CreateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/create-AM.dto";
import { UpdateAsignarAMDto } from "../../../domain/dtos/produccion/asignarAreaMesa/update-AM.dto";
import { CreateAsignarAM } from "../../../domain/use-case/produccion/asignarAM/create-asignarAM";
import { UpdateAsignarAM } from "../../../domain/use-case/produccion/asignarAM/update-asignarAM";
import { DesasignarMesa } from "../../../domain/use-case/produccion/asignarAM/update-desasignar";
import { GetAreasAsignadas } from "../../../domain/use-case/produccion/asignarAM/get-asignarAM";
import { ExisteMesaAsignada } from "../../../domain/use-case/produccion/asignarAM/get-existenciaMesa";


export class AsignarAMController {
    constructor(
        private readonly asignarAMRepository: AsignarAMRepositoryImpl
    ) {}

    public getAllByArea = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id_area);
        if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

        new GetAreasAsignadas(this.asignarAMRepository)
            .execute(id)
            .then(data => res.status(200).json(data))
            .catch(error => res.status(500).json({ error: error.message }));
    };

    public create = async (req: Request, res: Response) => {
        const [error, dto] = CreateAsignarAMDto.create(req.body);
        if (error) return res.status(400).json({ error });

        new CreateAsignarAM(this.asignarAMRepository)
            .execute(dto!)
            .then(data => res.status(201).json(data))
            .catch(error => res.status(400).json({ error: error.message }));
    };

    public update = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

        const [error, dto] = UpdateAsignarAMDto.create({ ...req.body, id });
        if (error) return res.status(400).json({ error });

        new UpdateAsignarAM(this.asignarAMRepository)
            .execute(id, dto!)
            .then(data => res.status(200).json(data))
            .catch(error => res.status(400).json({ error: error.message }));
    };

    public desasignar = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const update_by = parseInt(req.body.update_by);
        if (isNaN(id) || isNaN(update_by)) return res.status(400).json({ error: "ID o update_by inválido" });

        new DesasignarMesa(this.asignarAMRepository)
            .execute(id, update_by)
            .then(data => res.status(200).json(data))
            .catch(error => res.status(400).json({ error: error.message }));
    };

    public verificarMesa = async (req: Request, res: Response) => {
        const id_mesa = parseInt(req.params.id_mesa);
        if (isNaN(id_mesa)) return res.status(400).json({ error: "ID de mesa inválido" });
    
        new ExisteMesaAsignada(this.asignarAMRepository)
            .execute(id_mesa)
            .then(asignada => res.status(200).json({ asignada }))
            .catch(error => res.status(400).json({ error: error.message }));
    };

}