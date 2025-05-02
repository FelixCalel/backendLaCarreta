import { Request, Response } from 'express';
import { ProveedorRepositoryImpl } from '../../../infrastructure/repositories/proveedores.repository.impl';
import { GetProveedor } from '../../../domain/use-case/proveedores/get-proveedor';
import { CrearProveedorDto } from '../../../domain/dtos/Proveedores/crear-proveedor.dto';
import { CrearProveedor } from '../../../domain/use-case/proveedores/crear-proveedor';
import { ActualizarProveedorDto } from '../../../domain/dtos/Proveedores/update-proveedor.dto';
import { ActualizarProveedor } from '../../../domain/use-case/proveedores/update-proveedor';
import { EliminarProveedor } from '../../../domain/use-case/proveedores/eliminar-proveedor';


export class ProveedorController {

    constructor(
        private readonly proveedorRepository: ProveedorRepositoryImpl
    ) { }

    public listar = async (req: Request, res: Response) => {
        try {
          const proveedores = await new GetProveedor(this.proveedorRepository).execute();
      
          if (proveedores.length === 0) {
            // Si no hay proveedores, responde con un mensaje y un arreglo vacío
            return res.status(204).json({ message: "No se encontraron proveedores", data: [] });
          }
      
          // Responde con los proveedores obtenidos
          return res.json({ data: proveedores });
        } catch (error) {
          console.error("Error al listar proveedores:", error);
          return res.status(204).json({ error: "Error interno del servidor al listar proveedores" });
        }
      };
      

    // public getId = async (req: Request, res: Response) => {
    //     const id = Number(req.params.id);

    //     try {
    //         const proveedor = await new GetProveedor(this.proveedorRepository).executeById(id);
    //         if (!proveedor) {
    //             return res.status(404).json({ message: "Proveedor no encontrado" });
    //         }
    //         return res.json(proveedor);
    //     } catch (error) {
    //         console.error("Error al obtener proveedor:", error);
    //         return res.status(500).json({ error: "Error interno del servidor al obtener proveedor" });
    //     }
    // };

    public crear = async (req: Request, res: Response) => {
        const [error, crearProveedorDto] = CrearProveedorDto.create(req.body);
        if (error) {
            return res.status(400).json({ error });
        }

        new CrearProveedor(this.proveedorRepository)
            .execute(crearProveedorDto!)
            .then((proveedor) => res.status(201).json(proveedor))
            .catch((error) => res.status(400).json({ error: error.message }));
    };

    public actualizar = async (req: Request, res: Response) => {
        const [error, actualizarProveedorDto] = ActualizarProveedorDto.create({ ...req.body });
        if (error) return res.status(400).json({ error });

        new ActualizarProveedor(this.proveedorRepository)
            .execute(actualizarProveedorDto!)
            .then(proveedor => res.status(200).json(proveedor))
            .catch(error => res.status(400).json({ error: error.message }));
    };

    public eliminar = async (req: Request, res: Response) => {
        const id = Number(req.params.id);

        new EliminarProveedor(this.proveedorRepository)
            .execute(id)
            .then(() => res.status(200).json({ message: 'Proveedor eliminado' }))
            .catch((error) => res.status(400).json({ error: error.message }));
    };

}
