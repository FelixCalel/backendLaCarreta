import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors';
import { CiudadRepository } from '../../../domain/repositories/ciudad.repository';
import { GetAllCiudadCase } from '../../../domain/use-case/ciudad/get-ciudad';
import { CreateCiudadDto } from '../../../domain/dtos/ciudad/create-ciuad';
import { CreateCiudadCase } from '../../../domain/use-case/ciudad/create-ciudad';
import { UpdateCiudadDto } from '../../../domain/dtos/ciudad/update.ciudad';
import { DeleteCiudadCase } from '../../../domain/use-case/ciudad/delete-ciudad';
import { UpdateEstadoCiudadCase } from '../../../domain/use-case/ciudad/state-ciudad';
import { UpdateCiudadCase } from '../../../domain/use-case/ciudad/update-ciudad';


export class CiudadController {

    constructor(
        private readonly ciudadRepository: CiudadRepository){}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }

    public getAll = async (req: Request, res: Response) => {
        new GetAllCiudadCase(this.ciudadRepository)
            .execute()
            .then(ciudades => res.json(ciudades))
            .catch(error => this.handleError(error, res));
    }

    public create = async (req: Request, res: Response) => {
        console.log('Cupero de la solicitud', req.body);
        const [error, createCiudadDto] = CreateCiudadDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
            
        }
        try {
            new CreateCiudadCase(this.ciudadRepository)
            
                .execute(createCiudadDto!)
                .then(() => res.status(201).json({ message: 'Ciudad creada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
            
        }
    };
    
    public updateCiudadById = async (req: Request, res: Response) => {
        const { id } = req.params;
        
        // Incluir paisId desde el cuerpo de la solicitud si está presente
        const [error, updateCiudadDto] = UpdateCiudadDto.create({ ...req.body, id: Number(id) });
        
        console.log('Datos recibidos para actualizar la ciudad:', updateCiudadDto);  // Agregar este console.log para verificar
    
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }
    
        try {
            new UpdateCiudadCase(this.ciudadRepository)
                .execute(updateCiudadDto!)
                .then(() => res.status(200).json({ message: 'Ciudad actualizada exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    
    

    public deleteById = async (req: Request, res: Response) => {
        const { id } = req.params;
    
        try {
            new DeleteCiudadCase(this.ciudadRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Ciudad eliminada exitosamente' }))
                .catch((error) => {
                    if (error instanceof CustomError) {
                        return res.status(error.statusCode).json({ error: error.message });
                    }
                    this.handleError(error, res);
                });
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public updateEstadoCiudadById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estaActivo } = req.body;
    
        console.log('Valor de estaActivo recibido:', estaActivo);  // Verificar el valor
    
        // Crear el DTO con el id de la ciudad, no con paisId
        const [error, updateCiudadDto] = UpdateCiudadDto.create({ id: Number(id), estaActivo });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }
    
        try {
            new UpdateEstadoCiudadCase(this.ciudadRepository)
                .execute(updateCiudadDto!)
                .then(() => res.status(200).json({ message: 'Estado de la Ciudad actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    
    

}
