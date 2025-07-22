import { prisma } from "../.././../../data/postgres";
import { PedidoPRespository } from "../../../repositories/produccion/pedidoP.repository";
import { GetDetallesYProduccionUseCase } from "./interface";

export class GetDetallesYProduccion implements GetDetallesYProduccionUseCase {
  constructor(private readonly repository: PedidoPRespository) { }

  async execute(pedidoId: number): Promise<any[]> {
    try {
      if (!pedidoId || isNaN(pedidoId)) {
        throw new Error("ID de pedido inválido");
      }

      const detallesPedido = await this.repository.getDetallesPorPedido(pedidoId);

      // if (!detallesPedido || detallesPedido.length === 0) {
      //   throw new Error(`No se encontraron detalles para el pedido ${pedidoId}`);
      // }

      const detallesProduccion = await prisma.prod_pedido_produccion.findMany({
        where: {
          id_detallePedido: { in: detallesPedido.map((detalle) => detalle.id) },
        },
      });

      const result = detallesPedido.map((detalle) => {
        const detalleProduccion = detallesProduccion.find(
          (prod) => prod.id_detallePedido === detalle.id
        );
        return {
          ...detalle,
          ...detalleProduccion,
          estadoProduccion: detalleProduccion ? "En Producción" : "No en Producción",
        };
      });

      return result;
    } catch (error) {
      console.error(`Error al obtener los detalles de producción del pedido ${pedidoId}:`, error);
      throw error;
    }
  }

}
