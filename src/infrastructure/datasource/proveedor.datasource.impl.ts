import { prisma } from "../../data/postgres";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { Proveedor } from "../../domain/entities/proveedor.entity";
import { CrearProveedorDto } from "../../domain/dtos/Proveedores/crear-proveedor.dto";
import { ActualizarProveedorDto } from "../../domain/dtos/Proveedores/update-proveedor.dto";


export class ProveedorDataSourceImpl {
  async crear(crearProveedorDto: CrearProveedorDto): Promise<Proveedor> {
    try {
      const proveedor = await prisma.proveedor.create({
        data: crearProveedorDto as any,
      });

      console.log(proveedor);

      return Proveedor.fromObject(proveedor);
    } catch (error) {
      console.error(error);
      throw new Error(`No se pudo crear el proveedor: ${error}`);
    }
  }

  public async update(dto: ActualizarProveedorDto): Promise<Proveedor> {
    console.log(dto.id);

    try {
      const updateProveedor = await prisma.proveedor.update({
        where: { id: dto.id },
        data: dto.values,
      });

      console.log(updateProveedor);
      return Proveedor.fromObject(updateProveedor);
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError) {
        // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
        if (error.code === "P2025") {
          // Manejar el error "Registro no encontrado"
          console.error("Error: El proveedor no fue encontrado.");
        } else {
          // Manejar otros errores de Prisma
          console.error("Error de Prisma:", error.message);
        }
      } else {
        // Manejar otros tipos de errores
        console.error("Error inesperado:", error);
      }
      // Aquí puedes decidir cómo quieres manejar el error.
      throw error; // O manejar de otra manera
    }
  }

  async listar(): Promise<Proveedor[]> {
    try {
      const proveedores = await prisma.proveedor.findMany();
      console.log("Proveedores obtenidos desde la base de datos:", proveedores); // Verifica si obtienes datos

      if (proveedores.length === 0) {
        throw new Error("No se encontraron proveedores"); // Maneja la situación de no tener proveedores
      }

      const datos = proveedores.map((proveedor) =>
        Proveedor.fromObject(proveedor)
      ); // Convierte a la entidad Proveedor
      return datos;
    } catch (error) {
      console.error("Error al listar proveedores:", error);
      throw new Error("Error al listar proveedores"); // Asegúrate de lanzar un error adecuado si algo falla
    }
  }

  async getId(id: number): Promise<Proveedor> {
    try {
      const proveedor = await prisma.proveedor.findUnique({
        where: {
          id,
        },
      });

      if (!proveedor) {
        throw new Error("Proveedor no encontrado");
      }

      return Proveedor.fromObject(proveedor);
    } catch (error) {
      console.error("Error al obtener proveedor por ID:", error);
      throw new Error("Error al obtener proveedor");
    }
  }

  async eliminar(id: number): Promise<void> {
    try {
      await prisma.proveedor.delete({
        where: { id },
      });
    } catch (error) {
      const err = error as Error;
      throw new Error(
        `No se pudo eliminar el proveedor con ID ${id}: ${err.message}`
      );
    }
  }
}
