import { Request, Response } from 'express';
import { CustomError } from '../../domain/errors';
import { EstadoRepository } from '../../domain/repositories/estado.repository';
import { GetAllEstadoCase } from '../../domain/use-case/estado/get-pais';
import { CreateEstadoDto } from '../../domain/dtos/estado/crear.estado.dto';
import { CreateEstadoCase } from '../../domain/use-case/estado/crear.estado.case';
import { UpdateEstadoDto } from '../../domain/dtos/estado/actualizar.estado.dto';
import { DeleteEstadoCase } from '../../domain/use-case/estado/delete-pais';
import { UpdateEstadoCase } from '../../domain/use-case/estado/update-pais';

export class EstadoController {
  constructor(private readonly estadoRepository: EstadoRepository) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    return res.status(500).json({ error: 'Internal Server Error' });
  }

  public getAll = async (req: Request, res: Response) => {
    new GetAllEstadoCase(this.estadoRepository)
      .execute()
      .then(estados => res.json(estados))
      .catch(error => this.handleError(error, res));
  }

  public create = async (req: Request, res: Response) => {
    const [error, createEstadoDto] = CreateEstadoDto.create(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    new CreateEstadoCase(this.estadoRepository)
      .execute(createEstadoDto!)
      .then(() => res.status(201).json({ message: 'Estado creado exitosamente' }))
      .catch((error) => this.handleError(error, res));
  };

  public updateById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const [error, updateEstadoDto] = UpdateEstadoDto.create({ ...req.body, id: Number(id) });
    if (error) {
      return res.status(400).json({ message: error });
    }

    new UpdateEstadoCase(this.estadoRepository)
      .execute(updateEstadoDto!)
      .then(() => res.status(200).json({ message: 'Estado actualizado exitosamente' }))
      .catch((error) => this.handleError(error, res));
  };

  public deleteById = async (req: Request, res: Response) => {
    const { id } = req.params;

    new DeleteEstadoCase(this.estadoRepository)
      .execute(Number(id))
      .then(() => res.status(200).json({ message: 'Estado eliminado exitosamente' }))
      .catch((error) => this.handleError(error, res));
  };
}
