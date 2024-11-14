
import { Empresa } from "../../domain/entities/empresa.entity";
import { CreateEmpresaDto } from "../dtos/empresas/crear-empresa.dto";
import { UpdateEmpresaDto } from "../dtos/empresas/update-empresa.dto";

export abstract class EmpresaDatasource {
  abstract create(createEmpresaDto: CreateEmpresaDto): Promise<Empresa>;
  abstract updatedById(updateEmpresaDto: UpdateEmpresaDto): Promise<Empresa>;
  abstract getAll(): Promise<Empresa[]>;
  abstract getById(id: number): Promise<Empresa | null>;
  abstract delete(id: number): Promise<void>;
}
