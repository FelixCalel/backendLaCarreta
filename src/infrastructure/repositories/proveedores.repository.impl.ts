import { CrearProveedorDto } from "../../domain/dtos/Proveedores/crear-proveedor.dto";
import { ActualizarProveedorDto } from "../../domain/dtos/Proveedores/update-proveedor.dto";
import { Proveedor } from "../../domain/entities/proveedor.entity";
import { proveedorRepository } from "../../domain/repositories/proveedor.repository";
import { ProveedorDataSourceImpl } from "../datasource/proveedor.datasource.impl";


export class ProveedorRepositoryImpl implements proveedorRepository {

    constructor(
        private readonly datasource: ProveedorDataSourceImpl
    ){}

    getAll(): Promise<Proveedor[]> {
        return  this.datasource.listar();
    }

   async  getId(id: number): Promise<Proveedor>{
        return await this.datasource.getId(id);
    }

    async crear(crearProveedorDto: CrearProveedorDto): Promise<Proveedor>{
        return await this.datasource.crear(crearProveedorDto);

    }

    async update(dto: ActualizarProveedorDto): Promise<Proveedor>{
        return await this.datasource.update(dto);

    }

    async eliminar(id: number): Promise<void>{
        return await this.datasource.eliminar(id);
    }
}