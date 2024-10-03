import { CrearAsignacionMODto } from "../dtos/AsignarModuloOpciones/crear-asignacionMO.dto";
import { ActualizarAsignarMODto } from "../dtos/AsignarModuloOpciones/update-asignacionMO.dto";
import { AsignarOpcionModulo } from "../entities/asignar_opcion_modulo.entity";



export abstract class  asignarMODataSource {


    abstract listar() : Promise<AsignarOpcionModulo[]>;
    abstract getId(id : number) : Promise<AsignarOpcionModulo>;
    abstract crear( crearEmpresaDto : CrearAsignacionMODto): Promise<AsignarOpcionModulo>;
    abstract update( dto:  ActualizarAsignarMODto): Promise<AsignarOpcionModulo>;



}