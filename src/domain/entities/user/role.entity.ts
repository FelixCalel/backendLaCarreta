import { CustomError } from "../../errors/custom.error";

export class RoleEntity {
 
    constructor(
        public id: number,
        public nameRoles: string,
        public updateAt: Date,
        public createAt: Date,
        public isActive: boolean,
        public permissions: string[],
        public users: string[],
        // public createdBy: string
        // public users: string[]
    ){}

    public static fromObject( 
        object: {
            [key: string]: any
        }
    ): RoleEntity {

        const { id, 
            nameRoles,
            createAt, 
            updateAt, 
            isActive, 
            permissions,
            users
         } = object;

        if(!id) throw CustomError.badRequest('Missing id')
        if(!nameRoles) throw CustomError.badRequest('Missing Role name')

        return new RoleEntity( 
            id, 
            nameRoles, 
            createAt, 
            updateAt, 
            isActive, 
            permissions,
            users 
        )
    }

}