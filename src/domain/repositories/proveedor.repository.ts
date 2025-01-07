import { CrearProveedorDto } from "../dtos/Proveedores/crear-proveedor.dto";
import { ActualizarProveedorDto } from "../dtos/Proveedores/update-proveedor.dto";
import { Proveedor } from "../entities/proveedor.entity";


export abstract class proveedorRepository {

    abstract getAll(): Promise<Proveedor[]>;
    abstract getId(id: number):  Promise<Proveedor>;
    abstract crear(crearProveedorDto: CrearProveedorDto ): Promise<Proveedor>;
    abstract update( dto: ActualizarProveedorDto) : Promise<Proveedor>;
    abstract eliminar(id: number): Promise<void>;

}