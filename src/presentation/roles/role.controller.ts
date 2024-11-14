import { Request, Response } from 'express';
import { ActualizarOpcion } from '../../domain/use-case/opciones/update-modulo';
import { RoleRepositoryImpl } from '../../infrastructure/repositories/role.repository.impl';
import { GetRole } from '../../domain/use-case/roles/get-role';
import { GetRoleMetadataUseCase } from '../../domain/use-case/roles/get-role-metadata';
import { CrearRoleDto } from '../../domain/dtos/roles/crear-role.dto';
import { ActualizarRoleDto } from '../../domain/dtos/roles/update-role.dto';
import { ActualizarRole } from '../../domain/use-case/roles/update-role';
import { CrearRole } from '../../domain/use-case/roles/crear-role';
import { EliminarRoles } from '../../domain/use-case/roles/eliminar-role';




export class RoleController {

    constructor(
        private readonly roleRepository: RoleRepositoryImpl
    ) { }


    public listar = async (req: Request, res: Response) => {
        try {
            const roles = await new GetRole(this.roleRepository).execute();

            if (roles.length === 0) {
                // Si no hay roles, responde con un 404
                return res.status(404).json({ message: "No se encontraron roles" });
            }

            // Responde con los roles obtenidos
            return res.json(roles);
        } catch (error) {
            console.error("Error al listar roles:", error);
            return res.status(500).json({ error: "Error interno del servidor al listar roles" });
        }
    };




    public getId = async (req: Request, res: Response) => {

        const roleCase = new GetRoleMetadataUseCase();
        const metadata = await roleCase.execute();
        return res.json(metadata);
    }



    public crear = async (req: Request, res: Response) => {

        const opcion = CrearRoleDto.create(req.body);
        if (opcion[0] !== 'SUCCESS') {
            return res.status(400).json({ error: opcion[0] });
        }

        new CrearRole(this.roleRepository)
            .execute(opcion[1] as any)
            .then((sync) => res.status(200).json(sync))
            .catch((error) => res.status(400).json({ error: error.message }));
    };



    public actualizar = async (req: Request, res: Response) => {



        const [error, actualizarRoleDto] = ActualizarRoleDto.create({ ...req.body })
        if (error) return res.status(400).json({ error })

        new ActualizarRole(this.roleRepository)
            .execute(actualizarRoleDto!)
            .then(role => res.status(200).json(role))
            .catch(error => res.status(400).json({ error }))

    }

    public getRoleMetadata = async (req: Request, res: Response) => {

        const roleCase = new GetRoleMetadataUseCase();
        const metadata = await roleCase.execute();
        return res.json(metadata);
    }

    public eliminar = async (req: Request, res: Response) => {
        const id = Number(req.params.id);
        new EliminarRoles (this.roleRepository)
        .execute(id)
        .then(() => res.status(200).json({ message: 'Role eliminado' }))
        .catch((error) => res.status(400).json({ error: error.message }));
    }

}
