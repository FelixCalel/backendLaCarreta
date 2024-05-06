import { Request, Response } from 'express';
import { socioRepository } from '../../domain/repositories/socio.repository';
import { SocioRepositoryImpl } from '../../infrastructure/repositories/socio.repository.impl';
import { GetSocios } from '../case-use/socios/get-socios';
import { CrearSocioDto } from '../../domain/dtos/socios/crear-socio.dto';
import { ActualizarSocioDto } from '../../domain/dtos/socios/update-socio.dto';
import { CrearSocio } from '../../domain/use-case/socio/crear-socio';
import { ActualzarSocio } from '../case-use/socios/update-socio';
import { SocioNegocio } from '../../domain/entities/socios.entity';
import { spInsSocio } from '../services/sharpoint.service';

export class SocioDeNegocioController {

    constructor(
        private readonly socioRepository: SocioRepositoryImpl
    ){}


    public getAll = async (req: Request, res: Response) => {
        
        new GetSocios( this.socioRepository)
        .execute()
        .then(socio => res.json(socio))
        .catch( error => res.status(400).json({error}))
        
     
    }


    
    public getId = async (req: Request, res: Response) => {

        const jsonresp  = { data: 'Muestra Proveedor'}
        
        
        
        return    res.json(jsonresp)
    }


    
    public crear = async (req: Request, res: Response) => {

        const socio = CrearSocioDto.create(req.body);
        if (socio[0] !== 'SUCCESS'){
            return res.status(400).json({ error: socio[0] });
        }
        
        new CrearSocio(this.socioRepository)
              .execute(socio[1] as any)
              .then((sync) => res.status(200).json(sync))
              .catch((error) => res.status(400).json({ error: error.message }));
          };
    

    
    public actualizar = async (req: Request, res: Response) => {

 

        const [error,actualizarSocioDto] = ActualizarSocioDto.create( {...req.body})
        if (error) return res.status(400).json({ error })
        
        new ActualzarSocio(this.socioRepository)
        .execute( actualizarSocioDto!)
        .then( socio => res.status(200).json( socio))
        .catch (error => res.status(400).json( {error }))
        
       
    }





}