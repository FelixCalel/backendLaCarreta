export class Muestreo {
    constructor(
        public id: number,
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
        public createdAt: Date,
        public updatedAt: Date,
        public qaId?: number | null,
    ) { }

    static fromObject(obj: any): Muestreo {
        return new Muestreo(
            obj.id,
            Boolean(obj.transporte_inocuidad),
            Boolean(obj.personal_inocuidad),
            Boolean(obj.producto_inocuidad),
            Boolean(obj.temperatura_transporte),
            Boolean(obj.etiquetado),
            Number(obj.porcentaje),
            String(obj.resultado ?? ''),
            Number(obj.brix_promedio),
            String(obj.temperatura ?? '-'),
            String(obj.desicion ?? 'PENDIENTE'),
            Number(obj.createdBy),
            Number(obj.updatedBy),
            new Date(obj.createdAt),
            new Date(obj.updatedAt),
            obj.qaId ?? null,
        );
    }
}
