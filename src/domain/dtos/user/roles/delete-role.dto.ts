
export class DeleteRoleDto {

    private constructor(
        public readonly id: number,
        public readonly nameRoles: string,
        public readonly isActive: boolean = false,
        public readonly updateAt: Date,
        public readonly createAt: Date,
    ){}

    static delete( props: {[key: string]: any}):[string?, DeleteRoleDto?]{

        let { id, nameRoles, updateAt, createAt, isActive = false } = props

        // let deActive = isActive
 
        if( !id ) return ['Id role is a must in DTO', undefined]
        // if( isActive === false ) return ['role already deactivated', undefined]
        // if( isActive && isActive === true ){ isActive = false }

        return [undefined, new DeleteRoleDto(id, nameRoles, updateAt, createAt, isActive)]

    }

}