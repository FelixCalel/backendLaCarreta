export class CreateMuestreoDto {
    constructor(
        public transporte_inocuidad: boolean,
        public personal_inocuidad: boolean,
        public producto_inocuidad: boolean,
        public temperatura_transporte: boolean,
        public etiquetado: boolean,
        public porcentaje: number,
        public resultado: string,
        public brix_promedio: number,
        public temperatura: string,
        public desicion: string,
        public createdBy: number,
        public updatedBy: number,
        public qaId?: number,
    ) { }

    static create(props: { [k: string]: any }): [string?, CreateMuestreoDto?] {
        const {
            transporte_inocuidad = false,
            personal_inocuidad = false,
            producto_inocuidad = false,
            temperatura_transporte = false,
            etiquetado = false,
            porcentaje = 0,
            resultado = '',
            brix_promedio = 0,
            temperatura = '-',
            desicion = 'PENDIENTE',
            createdBy,
            updatedBy,
            qaId,
        } = props;

        const errors: string[] = [];
        if (createdBy === undefined) errors.push('createdBy es requerido');
        if (updatedBy === undefined) errors.push('updatedBy es requerido');
        if (typeof temperatura !== 'string') errors.push('temperatura debe ser string');
        if (typeof desicion !== 'string') errors.push('desicion debe ser string');

        if (errors.length) return [errors.join(', ')];
        return [
            undefined,
            new CreateMuestreoDto(
                Boolean(transporte_inocuidad),
                Boolean(personal_inocuidad),
                Boolean(producto_inocuidad),
                Boolean(temperatura_transporte),
                Boolean(etiquetado),
                Number(porcentaje),
                String(resultado),
                Number(brix_promedio),
                String(temperatura),
                String(desicion),
                Number(createdBy),
                Number(updatedBy),
                qaId !== undefined ? Number(qaId) : undefined,
            ),
        ];
    }

    toPlainObject() {
        const base: any = {
            transporte_inocuidad: this.transporte_inocuidad,
            personal_inocuidad: this.personal_inocuidad,
            producto_inocuidad: this.producto_inocuidad,
            temperatura_transporte: this.temperatura_transporte,
            etiquetado: this.etiquetado,
            porcentaje: this.porcentaje,
            resultado: this.resultado,
            brix_promedio: this.brix_promedio,
            temperatura: this.temperatura,
            desicion: this.desicion,
            createdBy: this.createdBy,
            updatedBy: this.updatedBy,
        };
        if (this.qaId !== undefined) base.qaId = this.qaId; // solo si existe en tu esquema
        return base;
    }
}
