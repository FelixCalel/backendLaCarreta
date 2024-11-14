export class CreateDeuDto{

    private constructor(
        // public readonly id: number,
        public readonly correlativo:string,
        public readonly nit: string,
        public readonly nombre: string,
        public readonly direccion: string,
        public readonly telefono: string,
        public readonly correo: string,
        public readonly direccionEntrega: string,
        public readonly plazoCredito: number,
        // public readonly updateAt: string,
        // public readonly store: string[],
        // public readonly Lista_Precio: string | undefined,
    ){}

    static create(
        props:{ [ key: string ]: any }
    ):[
        string?, CreateDeuDto?
    ]{
        const {
            correlativo,
            nit,
            nombre,
            direccion,
            telefono,
            correo,
            direccionEntrega,
            plazoCredito,
            // updateAt,
            // store,
            // Lista_Precio,
        } = props

        if( !correlativo ) return ['El correlativo es requerido', undefined]
        if( !nombre ) return ['Nombre es requerido', undefined]

        return [
            undefined,
            new CreateDeuDto(
                // id,
                correlativo,
                nit,
                nombre,
                direccion,
                telefono,
                correo,
                direccionEntrega,
                plazoCredito,
                // updateAt,
                // store,
                // Lista_Precio,
            )
        ]

    }

}