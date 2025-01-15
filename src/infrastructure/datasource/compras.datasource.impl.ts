import { Compras } from "../../domain/entities/compras.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { ComprasDatasource } from "../../domain/datasources/compras.datasource";
import { CreateComprasDto } from "../../domain/dtos/compras/create-compras";
import { UpdateComprasDto } from "../../domain/dtos/compras/update.compras";


export class ComprasDataSourceImpl implements ComprasDatasource {
  
    async create(createComprasDto: CreateComprasDto): Promise<Compras> {
      try {       
        const newDoc = await prisma.compras.create({
          data: {
            productoId: createComprasDto.productoId,
            codigo: createComprasDto.codigo ?? '',
            nombre: createComprasDto.nombre,
            deudorId: createComprasDto.deudorId,
            proveedorId: createComprasDto.proveedorId,
            cantidad: createComprasDto.cantidad,
            pedido_venta: createComprasDto.pedido_venta,
            pedido_compra: createComprasDto.pedido_compra,
            estado: createComprasDto.estado ?? true, // Activo por defecto
            fecha: createComprasDto.fecha ?? new Date(),
          },
        });
  
        console.log('Compra creada exitosamente');
        return Compras.fromObject(newDoc);
      } catch (error) {
        if (error instanceof CustomError) {
          console.error(error.message);
        } else {
          console.error('Error al crear la Compra:', error);
        }
        throw error;
      }
    }
  
    async updatedById(updateComprasDto: UpdateComprasDto): Promise<Compras> {
      const { id, codigo, } = updateComprasDto;
      
      const cleanUpdateData: any = {};
      Object.keys(updateComprasDto).forEach(key => {
        const keyTyped = key as keyof typeof updateComprasDto;
        if (updateComprasDto[keyTyped] !== undefined) {
          cleanUpdateData[keyTyped] = updateComprasDto[keyTyped];
        }
      });
  
      if (codigo) { // Solo verifica duplicados si el código está definido
        const duplicate = await prisma.compras.findFirst({
          where: {
            AND: [
              { id: { not: id } },
              { codigo },
              { estado: true }
            ]
          }
        });
  
        if (duplicate) {
          throw CustomError.badRequest('Ya existe un registro con los mismos datos activos');
        }
      }
  
      const updatedDoc = await prisma.compras.update({
        where: { id },
        data: {
          ...cleanUpdateData,
          actualizadoEl: new Date(), // Actualizar la fecha de modificación
        },
      });
  
      console.log('Compra actualizada exitosamente');
      return Compras.fromObject(updatedDoc);
    }
  
    async getAll(): Promise<Compras[]> {
      const comprasDB = await prisma.compras.findMany({
        where: { estado: true }, // Solo compras activas
      });
      console.log('Compras encontradas:', comprasDB.length);
      return comprasDB.map(data => Compras.fromObject(data));
    }
  
    async getById(id: number): Promise<Compras | null> {
      const getOneData = await prisma.compras.findFirst({ where: { id, estado: true } });
  
      if (!getOneData) throw CustomError.badRequest('Compra no encontrada o no existe en la DB');
  
      return Compras.fromObject(getOneData);
    }
  
    async delete(id: number): Promise<void> {
      try {
        // Verificar si la compra existe antes de eliminar
        const compra = await prisma.compras.findUnique({ where: { id } });
  
        if (!compra) {
          throw CustomError.badRequest('Compra no encontrada');
        }
  
        await prisma.compras.delete({ where: { id } });
        console.log('Compra eliminada exitosamente');
      } catch (error) {
        console.error('Error al eliminar la compra:', error);
        throw error;
      }
    }
  }