export class PedidoProductionMetadataDTO {
    name: string;
    type: string;
    isNullable: string;
    defaultValue: string | null;

    constructor(
        name: string,
        type: string,
        isNullable: string,
        defaultValue: string | null
    ) {
        this.name = name;
        this.type = type;
        this.isNullable = isNullable;
        this.defaultValue = defaultValue;
    }
}
