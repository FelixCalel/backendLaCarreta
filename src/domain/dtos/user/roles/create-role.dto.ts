import { Roles } from "../../../../ts/entity/eRoles";


export class CreateRoleDto {

    private constructor(
        public readonly nameRoles: Roles,
        // public readonly createdBy: { connect: { id: string}}
    ){}

    static createRole( props:{ [key:string]: any }) : [string?, CreateRoleDto?] {

        const { nameRoles } = props;

        if( !nameRoles || nameRoles.length === 0 ) return ['Role is required', undefined]

        return [undefined, new CreateRoleDto(nameRoles)]
        // return [undefined, new CreateRoleDto(nameRoles, createdBy)]

    }

}