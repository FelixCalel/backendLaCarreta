import { Roles } from "../../../../ts/entity/eRoles";


export class UpdateRoleDto {
    
    private constructor(
        public readonly id: number,
        public readonly nameRoles: Roles | string,
        public readonly updateAt: Date,
        public readonly createAt: Date,
        public readonly isActive: boolean,
    ){}

    get values(){

        const returnObj: {[key: string]:any}  = {}

        if( this.nameRoles ) returnObj.nameRoles = this.nameRoles
        if( this.updateAt ) returnObj.updateAt = new Date()

        return returnObj;
    }

    static update( props: {[key: string]: any}): [string?, UpdateRoleDto?]{

        const { id, nameRoles, updateAt = new Date(), createAt, isActive } = props;

        if( !id ) {
            return ['id must be a valid id']
        }
        if( !nameRoles ) {
            return ['role name is required']
        }

        return [undefined, new UpdateRoleDto(id, nameRoles, updateAt, createAt, isActive)]
    }

}