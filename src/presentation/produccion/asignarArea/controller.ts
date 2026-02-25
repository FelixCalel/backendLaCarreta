import { Request, Response } from "express";
import { AsignarAreaRepositoryImpl } from "../../../infrastructure/repositories/produccion/asignarArea.repository.impl";
import { CreateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/create-AsigArea.dto";
import { UpdateAsignacionAreaDto } from "../../../domain/dtos/produccion/asignarArea/update-AsigArea.dto";
import { BulkAssignAreaDto } from "../../../domain/dtos/produccion/asignarArea/bulk-assign-area.dto";
import { GetAsignacionAreaByArea } from "../../../domain/use-case/produccion/asignarArea/get-asignacion";
import { CreateAsignacionArea } from "../../../domain/use-case/produccion/asignarArea/create-asignarArea";
import { UpdateAsignacionArea } from "../../../domain/use-case/produccion/asignarArea/update-asignacion";
import { BulkAssignArea } from "../../../domain/use-case/produccion/asignarArea/bulk-assign-area";
import { BulkRemoveArea } from "../../../domain/use-case/produccion/asignarArea/bulk-remove-area";
import { BulkRemoveAreaDto } from "../../../domain/dtos/produccion/asignarArea/bulk-remove-area.dto";

export class AsignarAreaController {
    constructor(
        private readonly asignarAreaRepository: AsignarAreaRepositoryImpl
    ) { }

    public getAllByAreaId = async (req: Request, res: Response) => {
        const id_area = parseInt(req.params.id_area);
        if (isNaN(id_area)) return res.status(400).json({ error: 'ID inválido' });

        new GetAsignacionAreaByArea(this.asignarAreaRepository)
            .execute(id_area)
            .then(asignaciones => res.status(200).json(asignaciones))
            .catch(error => res.status(400).json({ error: error.message }));
    }

    public create = async (req: Request, res: Response) => {
        const [error, dto] = CreateAsignacionAreaDto.create(req.body);
        if (error) return res.status(400).json({ error });

        new CreateAsignacionArea(this.asignarAreaRepository)
            .execute(dto!)
            .then(asignacion => res.status(201).json(asignacion))
            .catch(error => res.status(400).json({ error: error.message }));
    }

    public update = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });

        const [error, dto] = UpdateAsignacionAreaDto.create({ ...req.body, id });
        if (error) return res.status(400).json({ error });

        new UpdateAsignacionArea(this.asignarAreaRepository)
            .execute(id, dto!)
            .then(asignacion => res.status(200).json(asignacion))
            .catch(error => res.status(400).json({ error: error.message }));
    }

    public bulkAssign = async (req: Request, res: Response) => {
        const [error, dto] = BulkAssignAreaDto.create(req.body);
        if (error) return res.status(400).json({ error });

        new BulkAssignArea(this.asignarAreaRepository)
            .execute(dto!)
            .then(count => res.status(200).json({ message: `Se asignaron ${count} productos correctamente`, count }))
            .catch(error => res.status(400).json({ error: error.message }));
    }

    public bulkRemove = async (req: Request, res: Response) => {
        const [error, dto] = BulkRemoveAreaDto.create(req.body);
        if (error) return res.status(400).json({ error });

        new BulkRemoveArea(this.asignarAreaRepository)
            .execute(dto!)
            .then(count => res.status(200).json({ message: `Se quitaron ${count} productos correctamente`, count }))
            .catch(error => res.status(400).json({ error: error.message }));
    }

}
