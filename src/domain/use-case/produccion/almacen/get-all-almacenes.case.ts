import { ProdAlmacen } from "../../../entities/produccion/prod-almacen.entity";
import { AlmacenRepository } from "../../../repositories/produccion/almacen.repository";

export class GetAllAlmacenesCase {
  constructor(private readonly repo: AlmacenRepository) {}

  execute(): Promise<ProdAlmacen[]> {
    return this.repo.getAll();
  }
}
