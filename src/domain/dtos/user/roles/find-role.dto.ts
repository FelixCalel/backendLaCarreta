
export class FindRoleDto {

    private constructor(
        public readonly id: number,
        public readonly nameRoles?: string,
        public readonly updateAt?: Date,
        public readonly createAt?: Date,
        public readonly isActive?: boolean,
        public readonly users?: string[],
    ){}

    static find( 
        props: {
            [key: string]: any
        }
    ):[string?, FindRoleDto?]{

        const { 
            id, 
            nameRoles, 
            updateAt, 
            createAt, 
            isActive,
            users} = props

        if( !id ) return ['Id role is a must in DTO', undefined]

        return [undefined, new FindRoleDto(id, nameRoles, createAt, updateAt, isActive, users )]

    }

}