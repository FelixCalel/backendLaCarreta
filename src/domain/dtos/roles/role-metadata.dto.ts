

export class RoleMetadataDTO {
    name: string;
    type: string;
    orden: number;

    constructor( name: string, type: string, orden: number){

        this.name = name;
        this.type = type;
        this.orden = orden;
    }
}