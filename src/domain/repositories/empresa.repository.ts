import { CrearEmpresaDto } from "../dtos/empresas/crear-empresa.dto";
import { ActualizarEmpresaDto } from "../dtos/empresas/update-empresa.dto";
import { Empresa } from "../entities/empresas.entity";



export abstract class empresaRepository {

    abstract getAll(): Promise<Empresa[]>;

    abstract getId(id: number):  Promise<Empresa>;

    abstract crear(crearEmpresaDto: CrearEmpresaDto ): Promise<Empresa>;

    abstract update( dto: ActualizarEmpresaDto) : Promise<Empresa>;
    
}