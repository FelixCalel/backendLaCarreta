export class DeuEntity {

    constructor(
        public id: number,
        public correlativo: string,
        public nit: string,
        public name: string,
        public address: string,
        public phoneNumber: number,
        public email: string,
        public deliveryAddress: string,
        public creditTerm: number,
        public Lista_Precio: string | undefined,
        public updateAt: Date,
        public isActive: Boolean,
        // public store: string[],
        // public listUniquePrices: string[] | undefined,
        public companyId: number | undefined,
    ){}

    static fromObject(
        object:{ [ key: string ]:any }
    ){

        const {
            id,
            correlativo,
            nit,
            name,
            address,
            phoneNumber,
            email,
            deliveryAddress,
            creditTerm,
            Lista_Precio,
            updateAt,
            isActive,
            // store,
            // listUniquePrices,
            companyId,
        } = object;

        return new DeuEntity (
            id,
            correlativo,
            nit,
            name,
            address,
            phoneNumber,
            email,
            deliveryAddress,
            creditTerm,
            Lista_Precio,
            updateAt,
            isActive,
            // store,
            // listUniquePrices,
            companyId
        )

    }

}