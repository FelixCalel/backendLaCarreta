import { Request, Response } from 'express';
import { AreaRepositoryImpl } from "../../../infrastructure/repositories/produccion/area.repository.impl";
import { CreateAreaDto } from '../../../domain/dtos/produccion/area/create-area.dto';
import { UpdateAreaDto } from '../../../domain/dtos/produccion/area/update-area.dto';
import { GetAllAreas } from "../../../domain/use-case/produccion/area/get-area";
import { GetAreaById } from "../../../domain/use-case/produccion/area/get-areaById";
import { CreateArea } from "../../../domain/use-case/produccion/area/create-area";
import { UpdateArea } from "../../../domain/use-case/produccion/area/update-area";

export class AreaController {
    constructor(
      private readonly areaRepository: AreaRepositoryImpl
    ) {}
  
    public getAll = async (req: Request, res: Response) => {
      new GetAllAreas(this.areaRepository)
        .execute()
        .then(areas => res.status(200).json(areas))
        .catch(error => res.status(400).json({ error: error.message }));
    }
  
    public getById = async (req: Request, res: Response) => {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });
  
      new GetAreaById(this.areaRepository)
        .execute(id)
        .then(area => res.status(200).json(area))
        .catch(error => res.status(404).json({ error: error.message }));
    }
  
    public create = async (req: Request, res: Response) => {
      const [error, dto] = CreateAreaDto.create(req.body);
      if (error) return res.status(400).json({ error });
  
      new CreateArea(this.areaRepository)
        .execute(dto!)
        .then(area => res.status(201).json(area))
        .catch(error => res.status(400).json({ error: error.message }));
    }
  
    public update = async (req: Request, res: Response) => {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });
  
      const [error, dto] = UpdateAreaDto.create({ ...req.body, id });
      if (error) return res.status(400).json({ error });
  
      new UpdateArea(this.areaRepository)
        .execute(id, dto!)
        .then(area => res.status(200).json(area))
        .catch(error => res.status(400).json({ error: error.message }));
    }
  }