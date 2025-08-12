export class UpdateMuestreoDto {
    constructor(
        public id: number,
        public transporte_inocuidad?: boolean,
        public personal_inocuidad?: boolean,
        public producto_inocuidad?: boolean,
        public temperatura_transporte?: boolean,
        public etiquetado?: boolean,
        public porcentaje?: number,
        public resultado?: string,
        public brix_promedio?: number,
        public temperatura?: string,
        public desicion?: string,
        public updatedBy?: number,
        public qaId?: number, // opcional por si tu esquema lo tiene
    ) { }

    static create(props: { [k: string]: any }): [string?, UpdateMuestreoDto?] {
        const {
            id,
            transporte_inocuidad,
            personal_inocuidad,
            producto_inocuidad,
            temperatura_transporte,
            etiquetado,
            porcentaje,
            resultado,
            brix_promedio,
            temperatura,
            desicion,
            updatedBy,
            qaId,
        } = props;

        if (id === undefined || isNaN(Number(id))) return ['id inválido'];

        return [
            undefined,
            new UpdateMuestreoDto(
                Number(id),
                transporte_inocuidad,
                personal_inocuidad,
                producto_inocuidad,
                temperatura_transporte,
                etiquetado,
                porcentaje !== undefined ? Number(porcentaje) : undefined,
                resultado,
                brix_promedio !== undefined ? Number(brix_promedio) : undefined,
                temperatura,
                desicion,
                updatedBy !== undefined ? Number(updatedBy) : undefined,
                qaId !== undefined ? Number(qaId) : undefined,
            ),
        ];
    }

    get values() {
        const v: any = {};
        if (this.transporte_inocuidad !== undefined) v.transporte_inocuidad = this.transporte_inocuidad;
        if (this.personal_inocuidad !== undefined) v.personal_inocuidad = this.personal_inocuidad;
        if (this.producto_inocuidad !== undefined) v.producto_inocuidad = this.producto_inocuidad;
        if (this.temperatura_transporte !== undefined) v.temperatura_transporte = this.temperatura_transporte;
        if (this.etiquetado !== undefined) v.etiquetado = this.etiquetado;
        if (this.porcentaje !== undefined) v.porcentaje = this.porcentaje;
        if (this.resultado !== undefined) v.resultado = this.resultado;
        if (this.brix_promedio !== undefined) v.brix_promedio = this.brix_promedio;
        if (this.temperatura !== undefined) v.temperatura = this.temperatura;
        if (this.desicion !== undefined) v.desicion = this.desicion;
        if (this.updatedBy !== undefined) v.updatedBy = this.updatedBy;
        if (this.qaId !== undefined) v.qaId = this.qaId; // solo si aplica a tu esquema
        return v;
    }
}
