export class Deudor {

    constructor(
        public id: number,
        public correlativo: string,
        public nit: string,
        public nombre: string,
        public direccion: string,
        public telefono: string,
        public correo: string,
        public vendedorId: number,
        public plazoCredito: number,
        public listaPrecio: number,
        public direccionEntrega: string,
        public estaActivo: string,
        public codigoVendedor: string,
        public nombreVendedor: string,
        public validTo: Date,
        // public listUniquePrices: string[] | undefined,
    ){}

    static fromObject(
        object:{ [ key: string ]:any }
    ){
        const {
            id,
            correlativo,
            nit,
            nombre,
            direccion,
            telefono,
            correo,
            vendedorId,
            plazoCredito,
            listaPrecio,
            direccionEntrega,
            estaActivo,
            codigoVendedor,
            nombreVendedor,
            validTo,
        } = object;

        return new Deudor (
            id,
            correlativo,
            nit,
            nombre,
            direccion,
            telefono,
            correo,
            vendedorId,
            plazoCredito,
            listaPrecio,
            direccionEntrega,
            estaActivo,
            codigoVendedor,
            nombreVendedor,
            validTo,
        )

    }

}