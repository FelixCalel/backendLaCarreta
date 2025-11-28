import { Request, Response } from 'express';
import { CrearAsignacionRMOPDto } from "../../../domain/dtos/AsignarRoleModuloOpcionesPermisos/crear-asignacionRMOP.dto"
import { ActualizarAsignarRMOPDto } from "../../../domain/dtos/AsignarRoleModuloOpcionesPermisos/update-asignacionRMOP.dto"
import { GetAsignacionRMOP } from "../../../domain/use-case/asignacionRMOP/get-asignacionRMOP"
import { ActualizarAsignarRMOP } from '../../../domain/use-case/asignacionRMOP/update-asignacionRMOP';
import { CrearAsignacionRMOP } from '../../../domain/use-case/asignacionRMOP/crear-asignacionRMOP';
import { GetAsignacionPermisoRMOP } from '../../../domain/use-case/asignacionRMOP/getPemisos-asignacionRMOP';
import { GetValidarUsuario } from '../../../domain/use-case/asignacionRMOP/getValidarUsuario';
import { AsignarRMOPRepositoryImpl } from '../../../infrastructure/repositories/asignarRMOP.repository.impl';
import { GetAsignarRMOPMetadataUseCase } from '../../../domain/use-case/asignacionRMOP/get-asignacionRMOP-metadata';
import { EliminarAsignacionRMOP } from '../../../domain/use-case/asignacionRMOP/eliminar-asignacionRMOP';
import { WssService } from '../../services/wss.service';


export class AsignarRMOPController {


    constructor(
        private readonly asignarRMOPRepository: AsignarRMOPRepositoryImpl
    ) { }


    public listar = async (req: Request, res: Response) => {

        new GetAsignacionRMOP(this.asignarRMOPRepository)
            .execute()
            .then(asignarRMOP => res.json(asignarRMOP))
            .catch(error => res.status(400).json({ error }))

    }


    public getId = async (req: Request, res: Response) => {
        try {
            const moduloCase = new GetAsignarRMOPMetadataUseCase();
            const metadata = await moduloCase.execute();
            return res.json(metadata);  // Debes asegurarte de que esta línea esté devolviendo la metadata correcta
        } catch (error) {
            return res.status(500).json({ message: "Error al obtener la metadata", error });
        }
    }



    public crear = async (req: Request, res: Response) => {
        const asignacionesArray = req.body;

        if (!Array.isArray(asignacionesArray)) {
            return res.status(400).json({ error: "Los datos deben estar en un array." });
        }

        const resultados = [];
        for (const asignacionData of asignacionesArray) {
            const [error, asignacionDto] = CrearAsignacionRMOPDto.create(asignacionData);
            if (error !== 'SUCCESS') {
                // Si hay un error en la validación, lo devolvemos
                return res.status(400).json({ error });
            }

            try {
                const resultado = await new CrearAsignacionRMOP(this.asignarRMOPRepository)
                    .execute(asignacionDto!);
                resultados.push(resultado);
            } catch (error) {
                const err = error as Error;
                return res.status(400).json({ error: err.message });
            }
        }

        // Notificar a todos los clientes que los permisos han cambiado
        try {
            WssService.instance.sendMessage('permissions-updated', {
                type: 'create',
                count: resultados.length
            });
        } catch (e) {
            console.error('Error sending WS message:', e);
        }

        return res.status(200).json(resultados);  // Devuelve los resultados después de procesar todo el array
    };



    public actualizar = async (req: Request, res: Response) => {
        const [error, actualizarAsignarMODto] = ActualizarAsignarRMOPDto.create({ ...req.body })
        if (error) return res.status(400).json({ error })

        new ActualizarAsignarRMOP(this.asignarRMOPRepository)
            .execute(actualizarAsignarMODto!)
            .then(opcion => {
                try {
                    WssService.instance.sendMessage('permissions-updated', {
                        type: 'update',
                        id: opcion.id
                    });
                } catch (e) {
                    console.error('Error sending WS message:', e);
                }
                res.status(200).json(opcion)
            })
            .catch(error => res.status(400).json({ error }))


    }

    public listarmodulosId = async (req: Request, res: Response) => {

        const id = parseInt(req.params.id);
        new GetAsignacionPermisoRMOP(this.asignarRMOPRepository)
            .execute(id)
            .then((permiso) => res.status(200).json(permiso))
            .catch((error) => res.status(400).json({ error }));
    }

    public validarUsuarioRuta = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const ruta = req.params.ruta;

        try {
            const tieneAcceso = await new GetValidarUsuario(this.asignarRMOPRepository).execute(id, ruta);
            res.status(200).json({ acceso: tieneAcceso });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }


    public getAsignacionRMOPMetadata = async (req: Request, res: Response) => {
        try {
            const moduloCase = new GetAsignarRMOPMetadataUseCase();
            const metadata = await moduloCase.execute();
            return res.json(metadata);  // Debes asegurarte de que esta línea esté devolviendo la metadata correcta
        } catch (error) {
            return res.status(500).json({ message: "Error al obtener la metadata", error });
        }
    }

    public eliminar = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);

        new EliminarAsignacionRMOP(this.asignarRMOPRepository)
            .execute(id)
            .then(() => {
                try {
                    WssService.instance.sendMessage('permissions-updated', {
                        type: 'delete',
                        id
                    });
                } catch (e) {
                    console.error('Error sending WS message:', e);
                }
                res.status(204).send()
            }) // 204 No Content cuando se elimina correctamente
            .catch((error: Error) => res.status(400).json({ error: error.message }));
    };


}