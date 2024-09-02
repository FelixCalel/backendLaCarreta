import { EmpresaDatasource } from "../../domain/datasources/empresa.datasource";
import { Empresa } from "../../domain/entities/empresa.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreateEmpresaDto } from "../../domain/dtos/empresas/crear-empresa.dto";
import { UpdateEmpresaDto } from "../../domain/dtos/empresas/update-empresa.dto";

export class EmpresaDataSourceImpl implements EmpresaDatasource {
  
  async create(createEmpresaDto: CreateEmpresaDto): Promise<Empresa> {
    try {
      const { nombre, nit } = createEmpresaDto;

      // Si NIT está definido, verifica si ya existe una empresa con ese NIT
      if (nit) {
        const dataExist = await prisma.empresa.findFirst({ where: { nit } });

        if (dataExist) {
          throw CustomError.badRequest("La Empresa ya existe");
        }
      }

      const newDoc = await prisma.empresa.create({
        data: {
          nombre: createEmpresaDto.nombre,
          alias: createEmpresaDto.alias,
          nit: nit ?? '', // Si nit es undefined, asigna un string vacío o maneja como prefieras
          baseDatos: createEmpresaDto.baseDatos,
          ipBaseDatos: createEmpresaDto.ipBaseDatos,
          estaActivo: createEmpresaDto.estaActivo,
          creadoEl: createEmpresaDto.creadoEl,
          actualizadoEl: createEmpresaDto.actualizadoEl,
          paisId: createEmpresaDto.paisId,
        },
      });
      console.log('Empresa creada exitosamente');
      return Empresa.fromObject(newDoc);
    } catch (error) {
      if (error instanceof CustomError) {
        console.error(error.message);
      } else {
        console.error('Error al crear la Empresa:', error);
      }
      throw error;
    }
  }

  async updatedById(updateEmpresaDto: UpdateEmpresaDto): Promise<Empresa> {
    const { id, nombre, alias, nit, baseDatos, ipBaseDatos, estaActivo, paisId } = updateEmpresaDto;
    
    const cleanUpdateData: any = {};
    Object.keys(updateEmpresaDto).forEach(key => {
      const keyTyped = key as keyof typeof updateEmpresaDto;
      if (updateEmpresaDto[keyTyped] !== undefined) {
        cleanUpdateData[keyTyped] = updateEmpresaDto[keyTyped];
      }
    });

    if (nit) { // Solo realiza la verificación de duplicados si nit está definido
      const duplicate = await prisma.empresa.findFirst({
        where: {
          AND: [
            { id: { not: id } },
            { nit },
            { estaActivo: true }
          ]
        }
      });

      if (duplicate) {
        throw CustomError.badRequest('Ya existe un registro con los mismos datos activos');
      }
    }

    const updatedDoc = await prisma.empresa.update({
      where: { id },
      data: cleanUpdateData,
    });

    return Empresa.fromObject(updatedDoc);
  }

  async getAll(): Promise<Empresa[]> {
    const empresasDB = await prisma.empresa.findMany({
      include: {
        pais: true, // Esto incluirá el país relacionado con cada empresa
      },
    });
    return empresasDB.map(data => Empresa.fromObject(data));
  }
  

  async getById(id: number): Promise<Empresa | null> {
    const getOneData = await prisma.empresa.findFirst({ where: { id, estaActivo: true } });

    if (!getOneData) throw CustomError.badRequest('Empresa no encontrada o no existe en la DB');

    return Empresa.fromObject(getOneData);
  }

  async delete(id: number): Promise<void> {
    await prisma.empresa.delete({ where: { id } });
    console.log('Empresa eliminada exitosamente');
  }
}
