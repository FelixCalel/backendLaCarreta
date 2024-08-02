import { regularExps } from "../../../config/regula-exp";
import { RoleEntity } from "../../entities/user/role.entity";


export class LoginUserDto {
     
    private constructor (
        public email: string,
        public password: string,
        public roles: RoleEntity[]
    ){}

    static access( 
        
        object: { [key: string]: any }

    ): [string?, LoginUserDto?]{
        
        const {email, password, roles} = object;

        if( !email ) return ['Missing email', undefined];
        if( !regularExps.email.test(email)) return ['Email is not valid', undefined]

        return [ undefined, new LoginUserDto( email, password, roles)]

    } 

    // checkStatusToken(){

    // } 
}