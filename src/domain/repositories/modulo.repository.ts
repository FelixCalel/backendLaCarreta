import { CrearModuloDto } from "../dtos/modulos/crear-modulo.dto";
import { ActualizarModuloDto } from "../dtos/modulos/update-modulo.dto";
import { Modulo } from "../entities/modulos.entity";



export abstract class moduloRepository {

    abstract getAll(): Promise<Modulo[]>;
    abstract getId(id: number):  Promise<Modulo>;
    abstract crear(crearEmpresaDto: CrearModuloDto ): Promise<Modulo>;
    abstract update( dto: ActualizarModuloDto) : Promise<Modulo>;
    abstract eliminar(id: number): Promise<void>;

}