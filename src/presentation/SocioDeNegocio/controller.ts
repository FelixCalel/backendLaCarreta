import { Request, Response } from 'express';

export class SocioDeNegocioController {

    constructor(){}


    public getAll = async (req: Request, res: Response) => {

     const jsonresp  = { data: 'Listado de proveedores'}
     
     
     
     return    res.json(jsonresp)
    }


    
    public getId = async (req: Request, res: Response) => {

        const jsonresp  = { data: 'Muestra Proveedor'}
        
        
        
        return    res.json(jsonresp)
    }


    
    public crear = async (req: Request, res: Response) => {

        const jsonresp  = { data: 'Crea Proveedor'}
        
        
        
        return    res.json(jsonresp)
    }

    
    public actualizar = async (req: Request, res: Response) => {

        const jsonresp  = { data: 'Actualiza Proveedor'}
        
        
        
        return    res.json(jsonresp)
    }




}