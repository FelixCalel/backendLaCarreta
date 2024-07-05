export class CreateDeuDto{

    private constructor(
        // public readonly id: number,
        public readonly correlativo:string,
        public readonly nit: string,
        public readonly name: string,
        public readonly address: string,
        public readonly phoneNumber: number,
        public readonly email: string,
        public readonly deliveryAddress: string,
        public readonly creditTerm: number,
        // public readonly updateAt: string,
        // public readonly store: string[],
        // public readonly Lista_Precio: string | undefined,
        public readonly companyId: number | undefined,
    ){}

    static create(
        props:{ [ key: string ]: any }
    ):[
        string?, CreateDeuDto?
    ]{
        const {
            // id,
            correlativo,
            nit,
            name,
            address,
            phoneNumber,
            email,
            deliveryAddress,
            creditTerm,
            // updateAt,
            // store,
            // Lista_Precio,
            companyId,
        } = props

        if( !correlativo ) return ['El correlativo es requerido', undefined]
        if( !name ) return ['Nombre es requerido', undefined]

        return [
            undefined,
            new CreateDeuDto(
                // id,
                correlativo,
                nit,
                name,
                address,
                phoneNumber,
                email,
                deliveryAddress,
                creditTerm,
                // updateAt,
                // store,
                // Lista_Precio,
                companyId
            )
        ]

    }

}