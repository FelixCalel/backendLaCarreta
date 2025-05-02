import { Request, Response } from 'express';
import { PermisoRepositoryImpl } from '../../../infrastructure/repositories/permiso.repository.impl';
import { GetPermiso } from '../../../domain/use-case/permisos/get-permiso';
import { GetPermisoMetadataUseCase } from '../../../domain/use-case/permisos/get-permiso-metadata';
import { CrearPermisoDto } from '../../../domain/dtos/permisos/crear-permiso.dto';
import { CrearPermiso } from '../../../domain/use-case/permisos/crear-permiso';
import { ActualizarPermisoDto } from '../../../domain/dtos/permisos/update-permiso.dto';
import { ActualizarPermiso } from '../../../domain/use-case/permisos/update-pemiso';



export class PermisoController {

    constructor(
        private readonly permisoRepository: PermisoRepositoryImpl
    ) { }


    public listar = async (req: Request, res: Response) => {

        new GetPermiso(this.permisoRepository)
            .execute()
            .then(permiso => res.json(permiso))
            .catch(error => res.status(400).json({ error }))


    }



    public getId = async (req: Request, res: Response) => {

        const permisoCase = new GetPermisoMetadataUseCase();
        const metadata = await permisoCase.execute();
        return res.json(metadata);
    }



    public crear = async (req: Request, res: Response) => {

        const permiso = CrearPermisoDto.create(req.body);
        if (permiso[0] !== 'SUCCESS') {
            return res.status(400).json({ error: permiso[0] });
        }

        new CrearPermiso(this.permisoRepository)
            .execute(permiso[1] as any)
            .then((sync) => res.status(200).json(sync))
            .catch((error) => res.status(400).json({ error: error.message }));
    };



    public actualizar = async (req: Request, res: Response) => {



        const [error, actualizarPermisoDto] = ActualizarPermisoDto.create({ ...req.body })
        if (error) return res.status(400).json({ error })

        new ActualizarPermiso(this.permisoRepository)
            .execute(actualizarPermisoDto!)
            .then(permiso => res.status(200).json(permiso))
            .catch(error => res.status(400).json({ error }))
    }

    public getPermisoMetadata = async (req: Request, res: Response) => {

        const permisoCase = new GetPermisoMetadataUseCase();
        const metadata = await permisoCase.execute();
        return res.json(metadata);
    }


}