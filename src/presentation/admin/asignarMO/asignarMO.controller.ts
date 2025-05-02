import { Request, Response } from 'express';
import { AsignarMORepositoryImpl } from '../../../infrastructure/repositories/asignarMO.repository.impl';
import { GetAsignacionMO } from '../../../domain/use-case/asignacionMO/get-asignacionMO';
import { CrearAsignacionMODto } from '../../../domain/dtos/AsignarModuloOpciones/crear-asignacionMO.dto';
import { CrearAsignacionMO } from '../../../domain/use-case/asignacionMO/crear-asignacionMO';
import { ActualizarAsignarMODto } from '../../../domain/dtos/AsignarModuloOpciones/update-asignacionMO.dto';
import { ActualizarAsignacionMO } from '../../../domain/use-case/asignacionMO/update-asingacionMo';





export class AsignarMOController {

    constructor(
        private readonly asignarMORepository: AsignarMORepositoryImpl
    ){}


    public listar = async (req: Request, res: Response) => {
  
        new GetAsignacionMO( this.asignarMORepository)
        .execute()
        .then(asignarMO => res.json(asignarMO))
        .catch( error => res.status(400).json({error}))
        
     
    }


    
    public getId = async (req: Request, res: Response) => {

        const jsonresp  = { data: 'Muestra asignarMO'}
        
        
        
        return    res.json(jsonresp)
    }


    
    public crear = async (req: Request, res: Response) => {

        const opcion = CrearAsignacionMODto.create(req.body);
        if (opcion[0] !== 'SUCCESS'){
            return res.status(400).json({ error: opcion[0] });
        }
        
        new CrearAsignacionMO(this.asignarMORepository)
              .execute(opcion[1] as any)
              .then((sync) => res.status(200).json(sync))
              .catch((error) => res.status(400).json({ error: error.message }));
          };
    

    
    public actualizar = async (req: Request, res: Response) => {

 

        const [error,actualizarAsignarMODto] = ActualizarAsignarMODto.create( {...req.body})
        if (error) return res.status(400).json({ error })
        
        new ActualizarAsignacionMO(this.asignarMORepository)
        .execute( actualizarAsignarMODto!)
        .then( opcion => res.status(200).json( opcion))
        .catch (error => res.status(400).json( {error }))
        
       
    }





}