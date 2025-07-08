import { CustomError } from "../errors/custom.error";

export class PedidoRecetaEntity {

    constructor(
        public id: number,
        public item: number,
        public descripcion: string,
        public cantidad_base: number,
        public cantidad_requerida: number,
        public nombre_unidad: string,
        public Almacen: number,
        public create_at: Date,
        public update_at: Date,
        public state: boolean,
        public pedido_produccionId: number
    ) { }

    public static fromObject(obj: { [key: string]: any }): PedidoRecetaEntity {
        const {
            id,
            item,
            descripcion,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            Almacen,
            create_at,
            update_at,
            state,
            pedido_produccionId,
        } = obj;

        if (!item) throw CustomError.badRequest('El campo item es requerido');
        if (!descripcion) throw CustomError.badRequest('El campo descripcion es requerido');
        if (!pedido_produccionId) throw CustomError.badRequest('Falta el pedido_produccionId');

        return new PedidoRecetaEntity(
            id,
            item,
            descripcion,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            Almacen,
            create_at ?? new Date(),
            update_at ?? new Date(),
            state ?? true,
            pedido_produccionId
        );
    }
}
