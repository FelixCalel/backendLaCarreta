
import { Request, Response } from 'express';
import { CrearModuloDto } from "../../domain/dtos/modulos/crear-modulo.dto"

import { ModuloRepositoryImpl } from "../../infrastructure/repositories/modulo.repository.impl"
import { CrearModulo } from '../../domain/use-case/modulos/crear-modulo';
import { ActualizarModuloDto } from '../../domain/dtos/modulos/update-modulo.dto';
import { GetModulo } from '../../domain/use-case/modulos/get-modulo';
import { ActualizarModulo } from '../../domain/use-case/modulos/update-modulo';
import { GetModuloMetadataUseCase } from '../../domain/use-case/modulos/get-modulo-metadata';
import { EliminarModulo } from '../../domain/use-case/modulos/eliminar-modulo';



export class ModuloController {

    constructor(
        private readonly moduloRepository: ModuloRepositoryImpl
    ){}


    public listar = async (req: Request, res: Response) => {
        
        new GetModulo( this.moduloRepository)
        .execute()
        .then(modulo => res.json(modulo))
        .catch( error => res.status(400).json({error}))
        
     
    }


    
    public getId = async (req: Request, res: Response) => {

        const moduloCase = new GetModuloMetadataUseCase();
        const metadata = await moduloCase.execute();
        return res.json(metadata);
    }


    
    public crear = async (req: Request, res: Response) => {

        const modulo = CrearModuloDto.create(req.body);
        if (modulo[0] !== 'SUCCESS'){
            return res.status(400).json({ error: modulo[0] });
        }
        
        new CrearModulo(this.moduloRepository)
              .execute(modulo[1] as any)
              .then((sync) => res.status(200).json(sync))
              .catch((error) => res.status(400).json({ error: error.message }));
          };
    

    
    public actualizar = async (req: Request, res: Response) => {

 

        const [error,actualizarModuloDto] = ActualizarModuloDto.create( {...req.body})
        if (error) return res.status(400).json({ error })
        
        new ActualizarModulo(this.moduloRepository)
        .execute( actualizarModuloDto!)
        .then( modulo => res.status(200).json( modulo))
        .catch (error => res.status(400).json( {error }))
        
       
    }

    public getModuloMetadata = async (req: Request, res: Response) => {

          const moduloCase = new GetModuloMetadataUseCase();
          const metadata = await moduloCase.execute();
          return res.json(metadata);
    }

    public eliminar = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        new EliminarModulo (this.moduloRepository)
        .execute(id)
        .then(() => res.status(200).json({ message: 'Modulo eliminado' }))
        .catch((error) => res.status(400).json({ error: error.message }));
    }



}