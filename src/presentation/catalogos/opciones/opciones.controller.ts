import { Request, Response } from 'express';
import { CrearOpcionDto } from "../../../domain/dtos/opciones/crear-opcion.dto"
import { ActualizarOpcionDto } from "../../../domain/dtos/opciones/update-opcion.dto"
import { GetOpcion } from '../../../domain/use-case/opciones/get-opcion';
import { CrearOpcion } from '../../../domain/use-case/opciones/crear-opcion';
import { ActualizarOpcion } from '../../../domain/use-case/opciones/update-modulo';
import { OpcionRepositoryImpl } from '../../../infrastructure/repositories/opcion.repository.impl';
import { GetOpcionMetadataUseCase } from '../../../domain/use-case/opciones/get-opcion-metadata';
import { EliminarOpcion } from '../../../domain/use-case/opciones/eliminar-opcion';




export class OpcionController {

    constructor(
        private readonly opcionRepository: OpcionRepositoryImpl
    ){}


    public listar = async (req: Request, res: Response) => {
        
        new GetOpcion( this.opcionRepository)
        .execute()
        .then(opcion => res.json(opcion))
        .catch( error => res.status(400).json({error}))
        
     
    }


    
    public getId = async (req: Request, res: Response) => {

        const opcionCase = new GetOpcionMetadataUseCase();
        const metadata = await opcionCase.execute();
        return res.json(metadata);
    }


    
    public crear = async (req: Request, res: Response) => {

        const opcion = CrearOpcionDto.create(req.body);
        if (opcion[0] !== 'SUCCESS'){
            return res.status(400).json({ error: opcion[0] });
        }
        
        new CrearOpcion(this.opcionRepository)
              .execute(opcion[1] as any)
              .then((sync) => res.status(200).json(sync))
              .catch((error) => res.status(400).json({ error: error.message }));
          };
    

    
    public actualizar = async (req: Request, res: Response) => {

 

        const [error,actualizarModuloDto] = ActualizarOpcionDto.create( {...req.body})
        if (error) return res.status(400).json({ error })
        
        new ActualizarOpcion(this.opcionRepository)
        .execute( actualizarModuloDto!)
        .then( opcion => res.status(200).json( opcion))
        .catch (error => res.status(400).json( {error }))
        
    }


    public getOpcionMetadata = async (req: Request, res: Response) => {

        const opcionCase = new GetOpcionMetadataUseCase();
        const metadata = await opcionCase.execute();
        return res.json(metadata);
  }

  public eliminar = async (req: Request, res: Response) => {

    const id = req.params.id;
    new EliminarOpcion(this.opcionRepository)
    .execute(Number(id))
    .then( () => res.status(200).json({ message: 'Opcion eliminado'}))
    .catch( error => res.status(400).json({ error }))
  }



}