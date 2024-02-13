import { promises } from "dns"
import { SocioNegocio } from "../entities/socios.entity"
import { CrearSocioDto } from "../dtos/socios/crear-socio.dto"
import { ActualizarSocioDto } from "../dtos/socios/update-socio.dto"




export abstract class socioRepository {

    abstract getAll(): Promise<SocioNegocio[]>;
    abstract getId(id: number):  Promise<SocioNegocio>;
    abstract crear(crearSocioDto: CrearSocioDto ): Promise<SocioNegocio>;
    abstract update( dto: ActualizarSocioDto) : Promise<SocioNegocio>;
}