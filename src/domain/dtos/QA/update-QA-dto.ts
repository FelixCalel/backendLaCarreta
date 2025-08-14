export class UpdateQaPedidoDto {
    constructor(
        public id: number,
        public pedidoProduccionId?: number,
        public loteId?: number,
        public caracteristicas?: string,
        public cantidad?: number,
        public id_unidadMedida?: number,
        public observaciones?: string | null,
        public estado?: boolean,
        public muestreoId?: number | null,
        public createdBy?: number,
        public updatedBy?: number,
        public createdAt?: Date,
        public updatedAt?: Date,
    ) { }

    get values() {
        const obj: Record<string, any> = {};
        if (this.id !== undefined) obj.id = this.id;
        if (this.pedidoProduccionId !== undefined) obj.pedidoProduccionId = this.pedidoProduccionId;
        if (this.loteId !== undefined) obj.loteId = this.loteId;
        if (this.caracteristicas !== undefined) obj.caracteristicas = this.caracteristicas;
        if (this.cantidad !== undefined) obj.cantidad = this.cantidad;
        if (this.id_unidadMedida !== undefined) obj.id_unidadMedida = this.id_unidadMedida;
        if (this.observaciones !== undefined) obj.observaciones = this.observaciones;
        if (this.estado !== undefined) obj.estado = this.estado;
        if (this.muestreoId !== undefined) obj.muestreoId = this.muestreoId;
        if (this.createdBy !== undefined) obj.createdBy = this.createdBy;
        if (this.updatedBy !== undefined) obj.updatedBy = this.updatedBy;
        if (this.createdAt !== undefined) obj.createdAt = this.createdAt;
        if (this.updatedAt !== undefined) obj.updatedAt = this.updatedAt;
        return obj;
    }

    static create(props: { [key: string]: any }): [string?, UpdateQaPedidoDto?] {
        const {
            id,
            pedidoProduccionId,
            pedidoId,
            loteId,
            caracteristicas,
            cantidad,
            id_unidadMedida,
            observaciones,
            estado,
            muestreoId,
            createdBy,
            updatedBy,
            createdAt,
            updatedAt,
        } = props;

        if (id === undefined || isNaN(Number(id))) {
            return ['id no es un número válido', undefined];
        }

        const dto = new UpdateQaPedidoDto(
            Number(id),
            pedidoProduccionId !== undefined ? Number(pedidoProduccionId) :
                (pedidoId !== undefined ? Number(pedidoId) : undefined),
            loteId !== undefined ? Number(loteId) : undefined,
            caracteristicas,
            cantidad !== undefined ? Number(cantidad) : undefined,
            id_unidadMedida !== undefined ? Number(id_unidadMedida) : undefined,
            observaciones ?? undefined,
            estado !== undefined ? Boolean(estado) : undefined,
            muestreoId !== undefined ? Number(muestreoId) : undefined,
            createdBy !== undefined ? Number(createdBy) : undefined,
            updatedBy !== undefined ? Number(updatedBy) : undefined,
            createdAt ? new Date(createdAt) : undefined,
            updatedAt ? new Date(updatedAt) : undefined,
        );

        return [undefined, dto];
    }
}
