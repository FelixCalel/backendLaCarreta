import { regularExps } from "../../../config/regula-exp";

export class SiginUserDto{

    private constructor(
        public id: number,
        public userName: string,
        public email: string,
        public password: string,
        public roleId: number,
        
    ){}

    static create( 
        object: { [key: string]: any }
    ) : [string?, SiginUserDto?]{

        const { id,
                userName, 
                email, 
                password, 
                roleId} = object;

        if( !email ) return ['Falta el correo', undefined];
        if( !regularExps.email.test(email)) return ['El correo es invalido', undefined]
            
        if(!password) return ['Falta la contraseña', undefined];

        return [undefined, new SiginUserDto(id, userName, email, password, roleId)]
    }

}