import { CrearOpcionDto } from "../dtos/opciones/crear-opcion.dto";
import { ActualizarOpcionDto } from "../dtos/opciones/update-opcion.dto";
import { Opcion } from "../entities/opciones.entity";




export abstract class opcionRepository {

    abstract getAll(): Promise<Opcion[]>;
    abstract getId(id: number):  Promise<Opcion>;
    abstract crear(crearOpcionDto: CrearOpcionDto ): Promise<Opcion>;
    abstract update( dto: ActualizarOpcionDto) : Promise<Opcion>;
    abstract eliminar(id: number): Promise<void>;

}