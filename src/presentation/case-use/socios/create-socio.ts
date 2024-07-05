import { SocioNegocio } from "@prisma/client";
import { socioRepository } from "../../../domain/repositories/socio.repository";
import { CrearSocioDto } from "../../../domain/dtos/socios/crear-socio.dto";

export interface CreateSocioUseCase {
  execute(props: { [key: string]: any }): Promise<SocioNegocio>;
}

export class CreateSocio implements CreateSocioUseCase {
  constructor(
    private readonly repository: socioRepository
  ) {}

  async execute(props: { [key: string]: any }): Promise<SocioNegocio> {
    const [error, dto] = CrearSocioDto.create(props);

    if (error) {
      throw new Error(error);
    }

    if (!dto) {
      throw new Error('Failed to create socio');
    }

    return this.repository.crear(dto);
  }
}
