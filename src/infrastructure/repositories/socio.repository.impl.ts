import { socioDataSource } from "../../domain/datasources/socio.datasource";
import { CrearSocioDto } from "../../domain/dtos/socios/crear-socio.dto";
import { ActualizarSocioDto } from "../../domain/dtos/socios/update-socio.dto";
import { SocioNegocio } from "../../domain/entities/socios.entity";
import { socioRepository } from "../../domain/repositories/socio.repository";




export class SocioRepositoryImpl implements socioRepository {


    constructor(
        private readonly datasoruce: socioDataSource
    ){}

    getAll(): Promise<SocioNegocio[]> {
        return  this.datasoruce.getAll();
    }

   async  getId(id: number): Promise<SocioNegocio>{
        return await this.datasoruce.getId(id);
    }

    async crear(crearSocioDto: CrearSocioDto): Promise<SocioNegocio>{
        return await this.datasoruce.crear(crearSocioDto);

    }

    async update(dto: ActualizarSocioDto): Promise<SocioNegocio>{
        return await this.datasoruce.update(dto);

    }


}