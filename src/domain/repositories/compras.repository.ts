import { CreateComprasDto } from "../dtos/compras/create-compras";
import { UpdateComprasDto } from "../dtos/compras/update.compras";
import { Compras } from "../entities/compras.entity";


export abstract class ComprasRepository {

  abstract getAll(roleId: number): Promise<Compras[]>;

  abstract create(createComprasDto: CreateComprasDto): Promise<Compras>;

  abstract updatedById(updateCiudadDto: UpdateComprasDto): Promise<Compras>;

  abstract getById(id: number): Promise<Compras | null>;

  abstract delete(id: number): Promise<void>;

  abstract createConsolidation(estadoId: number, fecha?: string): Promise<Compras[]>;

  abstract getConsolidatedByFecha(fecha: string): Promise<Compras[]>;

  abstract asignarProveedor(compraId: number, proveedorId: number, cantidad: number): Promise<void>;

  abstract desasignarProveedor(compraId: number, proveedorId: number): Promise<void>;

  abstract updateFecha(updatePedidosDto: UpdateComprasDto): Promise<Compras>;

}
