import { Request, Response } from 'express';
import { EmpresaRepositoryImpl } from '../../infrastructure/repositories/empresa.repository.impl';
import { CrearEmpresaDto } from '../../domain/dtos/empresas/crear-empresa.dto';
import { GetEmpresa } from '../case-use/empresas/get-empresas';
import { CrearEmpresa } from '../../domain/use-case/empresa/crear-empresa';
import { ActualizarEmpresaDto } from '../../domain/dtos/empresas/update-empresa.dto';
import { ActualzarEmpresa } from '../case-use/empresas/update-empresas';
import { spInsEmpresas } from '../services/sharpoint.service';


export class EmpresaController {

    constructor(
        private readonly empresaRepository: EmpresaRepositoryImpl
    ){}


    public getAll = async (req: Request, res: Response) => {
        
        new GetEmpresa( this.empresaRepository)
        .execute()
        .then(empresa => res.json(empresa))
        .catch( error => res.status(400).json({error}))
        
     
    }


    
    public getId = async (req: Request, res: Response) => {

        const jsonresp  = { data: 'Muestra Empresa'}
        
        
        
        return    res.json(jsonresp)
    }


    
    public crear = async (req: Request, res: Response) => {

        const empresa = CrearEmpresaDto.create(req.body);
        if (empresa[0] !== 'SUCCESS'){
            return res.status(400).json({ error: empresa[0] });
        }
        
        new CrearEmpresa(this.empresaRepository)
              .execute(empresa[1] as any)
              .then((sync) => res.status(200).json(sync))
              .catch((error) => res.status(400).json({ error: error.message }));
          };
    

    
    public actualizar = async (req: Request, res: Response) => {

 

        const [error,actualizarEmpresaDto] = ActualizarEmpresaDto.create( {...req.body})
        if (error) return res.status(400).json({ error })
        
        new ActualzarEmpresa(this.empresaRepository)
        .execute( actualizarEmpresaDto!)
        .then( empresa => res.status(200).json( empresa))
        .catch (error => res.status(400).json( {error }))
        
       
    }

    public insertarEmpresaSP = async (req: Request, res: Response)=> {
        const resultado = await spInsEmpresas();

        return res.status(200).json({"resultado:":resultado})
    }




}