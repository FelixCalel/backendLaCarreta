import { CustomError } from "../../errors/custom.error"


export class PermissionEntity {

    constructor(
        public id: number,
        public name: string,
        public userId: number,
        public createAt: Date,
        public updateAt: Date,
        public roles: string[],
        public isActive: boolean,
        public createdBy: string[]
    ){}

    static fromObject( object: {[key: string]: any}){

        const { id, name, userId, createAt, updateAt, roles, isActive, createdBy } = object

        if( !id ) throw CustomError.badRequest('Missin Id')
        if( !name ) throw CustomError.badRequest('Missing name')

        return new PermissionEntity(id, name, userId, createAt, updateAt, roles, isActive, createdBy )
    }

}