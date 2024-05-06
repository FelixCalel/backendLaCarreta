import { Empresa } from "../../../domain/entities/empresas.entity";
import { empresaRepository } from "../../../domain/repositories/empresa.repository";


export interface GetEmpresasUseCase {

    execute(): Promise<Empresa[]>
  
  }
  
  export class GetEmpresa implements GetEmpresasUseCase{
  
      constructor(
          private readonly repository: empresaRepository,
      ){}
  
      execute(): Promise<Empresa[]>{
         return this.repository.getAll();
  
      }
      
  }